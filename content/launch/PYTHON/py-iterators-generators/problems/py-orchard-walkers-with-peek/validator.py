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


r, c, q = ints(3, 1)
need(r * c <= 60000 and q <= 30000, "header")
for _ in range(r):
    ints(c, 0, 1000)
walkers, height, heavy, printed = 0, r, 0, 0
for _ in range(q):
    p = line().split()
    name, a = p[0], [int(t) for t in p[1:]]
    if name == "new":
        need(not a, "new")
        walkers += 1
    elif name in ("next", "peek", "rest"):
        need(len(a) == 1 and 1 <= a[0] <= walkers, "walker")
        heavy += name == "rest"
        printed += 1
    elif name == "set":
        need(len(a) == 3 and 1 <= a[0] <= height and 1 <= a[1] <= c and 0 <= a[2] <= 1000, "set")
    elif name == "row":
        need(len(a) == c and all(0 <= v <= 1000 for v in a), "row")
        height += 1
    else:
        need(name == "twin" and not a, "command")
        heavy += 1
        printed += 1
need(height * c <= 60000 and heavy <= 10 and printed >= 1, "limits")

need(AT == len(DATA), "extra lines at the end")
