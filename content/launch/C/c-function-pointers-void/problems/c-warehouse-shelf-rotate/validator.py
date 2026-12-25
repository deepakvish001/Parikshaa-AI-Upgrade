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


import re
n, q = ints(2, 1)
need(n <= 2000 and q <= 2000, "n or q is too large")
ints(n, -10**9, 10**9)
for _ in range(n):
    t = line().split()
    need(len(t) == 2 and re.fullmatch("[a-z]{1,11}", t[0]) and abs(int(t[1])) <= 10**9, "bad crate")
for _ in range(q):
    t = line().split()
    need(len(t) == 4 and t[0] in ("W", "C"), "bad turn")
    l, r, k = int(t[1]), int(t[2]), int(t[3])
    need(1 <= l <= r <= n and 0 <= k <= 10**9, "a turn is out of range")

need(AT == len(DATA), "extra lines at the end")
