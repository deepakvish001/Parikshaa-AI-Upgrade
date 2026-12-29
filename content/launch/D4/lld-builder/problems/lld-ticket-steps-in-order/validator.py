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


q = ints(1, 1, 500)[0]
size = {"start": 1, "ticket": 1, "leave": 3, "go": 3, "day": 3, "seat": 3, "meal": 3, "passenger": 3}
asked = 0
for _ in range(q):
    name, *rest = line().split(" ")
    need(name in size and len(rest) == size[name], "a command and its words")
    need(all(w in ("a", "b", "c", "d", "e", "f") for w in rest[:2]), "a place")
    need(all(1 <= len(w) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in w) for w in rest), "a word")
    need(name != "day" or (rest[2].isdigit() and 1 <= int(rest[2]) <= 366), "the day")
    asked += name == "ticket"
need(asked > 0, "no ticket is asked for")

need(AT == len(DATA), "extra lines at the end")
