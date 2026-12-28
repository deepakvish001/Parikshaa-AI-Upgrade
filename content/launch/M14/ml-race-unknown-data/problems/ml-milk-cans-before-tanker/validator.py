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


first = ints(2, 1, 93)
t, bar = first
need(t <= 20 and bar >= 60, "t is at most 20 and the bar at least 60")
old = new = 0
for _ in range(t):
    seed, sort, n, m = ints(4, 1, 1000000)
    need(sort <= 5 and 40 <= n <= 36000 and 10 <= m <= 36000, "a size is out of range")
    old += n
    new += m
    for _ in range(n):
        need(ints(4, 0, 999)[3] <= 1, "a mark is 0 or 1")
    for _ in range(m):
        ints(3, 0, 999)
need(old <= 36000 and new <= 36000, "the sums of n and m are at most 36000")

need(AT == len(DATA), "extra lines at the end")
