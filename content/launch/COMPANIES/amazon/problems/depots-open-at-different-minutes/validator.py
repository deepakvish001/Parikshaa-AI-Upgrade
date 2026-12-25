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


R, C, k = ints(3, 1, 100000)
need(R * C <= 100000, "cells")
need(k <= min(R * C, 20000), "k")
g = []
for _ in range(R):
    s = line()
    need(len(s) == C and set(s) <= {".", "#"}, "row")
    g.append(s)
seen = set()
for _ in range(k):
    a, b, t = ints(3, 0, 10**9)
    need(1 <= a <= R and 1 <= b <= C, "place")
    need(g[a - 1][b - 1] == ".", "lake")
    need((a, b) not in seen, "two depots")
    seen.add((a, b))

need(AT == len(DATA), "extra lines at the end")
