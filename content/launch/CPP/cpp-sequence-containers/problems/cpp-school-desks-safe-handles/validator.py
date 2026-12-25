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


q = ints(1, 1)[0]
need(q <= 80000, "q is too large")
joined = 0
for _ in range(q):
    p = [int(x) for x in line().split()]
    need(len(p) >= 1 and 1 <= p[0] <= 8, "bad type")
    t = p[0]
    need(len(p) == {1: 2, 2: 2, 3: 1, 4: 1, 5: 3, 6: 3, 7: 2, 8: 2}[t], "bad number of values")
    if t <= 2:
        need(0 <= p[1] <= 1000, "m is out of range")
        joined += 1
    elif t in (5, 8):
        need(1 <= p[1] <= joined, "no such student yet")
    elif t in (6, 7):
        need(1 <= p[1] <= 80000, "p is out of range")
    if t in (5, 6):
        need(1 <= p[2] <= 100, "d is out of range")

need(AT == len(DATA), "extra lines at the end")
