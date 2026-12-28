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


from bisect import bisect_left, bisect_right
t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    k = ints(1, 4, 50000)[0]
    total += k
    rows = [ints(k, 0, 1000000), ints(k, 0, 1000000)]
    fraud = ints(k, 0, 1)
    m = sum(fraud)
    need(m >= 2 and k - m >= 2, "at least 2 of each kind")
    v = 0.0
    for side in (1, 0):
        gaps = [0] * k
        for sign, row in zip((1, -1), rows):
            other = sorted(s for s, f in zip(row, fraud) if f != side)
            for i in range(k):
                if fraud[i] == side:
                    gaps[i] += sign * (bisect_left(other, row[i]) + bisect_right(other, row[i]))
        mine = [g for g, f in zip(gaps, fraud) if f == side]
        c, o = len(mine), k - len(mine)
        spread = c * sum(g * g for g in mine) - sum(mine) ** 2
        need(spread == 0 or spread / (4 * o * o * c * c * (c - 1)) >= 1e-9, "v is 0 or at least 1e-9")
need(total <= 50000, "the sum of k is at most 50000")

need(AT == len(DATA), "extra lines at the end")
