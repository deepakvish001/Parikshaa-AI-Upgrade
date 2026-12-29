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
size = {"employee": 1, "manager": 2, "sales": 2, "director": 2, "leave": 1, "parts": 0, "pay": 0, "slip": 0}
made, asked = set(), 0
for _ in range(q):
    word, *rest = line().split(" ")
    need(word in size and len(rest) == size[word] + 1, "a command and its parts")
    name = rest[0]
    need(0 < len(name) <= 20 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in name), "a name")
    need(all(x.isdigit() for x in rest[1:]), "a whole number")
    a = [int(x) for x in rest[1:]]
    if word in ("employee", "manager", "sales", "director"):
        need(30 <= a[0] <= 300000 and a[0] % 30 == 0, "basic")
        need(len(a) == 1 or a[1] <= (1000000 if word == "sales" else 100), "team or sales")
        made.add(name)
    need(name in made, "nobody has this name")
    need(word != "leave" or 1 <= a[0] <= 31, "days")
    asked += size[word] == 0
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
