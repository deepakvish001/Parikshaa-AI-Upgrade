import sys

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


q = ints(1, 1, 2000)[0]
size = {"coach": 1, "sleeper": 2, "ac": 3, "royal": 4, "change": 2, "describe": 0, "card": 0}
made, asked = set(), 0
for _ in range(q):
    word, *rest = line().split(" ")
    need(word in size and len(rest) == size[word] + 1, "a command and its parts")
    name = rest[0]
    need(0 < len(name) <= 20 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in name), "a name")
    if word == "change":
        need(rest[1] in ("seats", "berths", "degrees", "lamps", "wheels"), "a key")
        need(rest[2].isdigit() and int(rest[2]) <= 200, "a value out of range")
    elif size[word]:
        need(all(x.isdigit() for x in rest[1:]), "a whole number")
        a = [int(x) for x in rest[1:]]
        need(1 <= a[0] <= 100, "seats")
        need(len(a) < 2 or 1 <= a[1] <= a[0], "berths")
        need(len(a) < 3 or 16 <= a[2] <= 30, "degrees")
        need(len(a) < 4 or 1 <= a[3] <= 9, "lamps")
        made.add(name)
    need(name in made, "no coach has this name")
    asked += word in ("change", "describe", "card")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
