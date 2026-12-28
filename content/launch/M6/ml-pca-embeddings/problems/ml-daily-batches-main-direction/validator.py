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


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    d, days = ints(2, 1, 400)
    need(d <= 30, "d is at most 30")
    n, mean, S = 0, [0.0] * d, [[0.0] * d for _ in range(d)]
    for night in range(days):
        b = ints(1, 0 if night else 1, 2000)[0]
        total += b * d
        for _ in range(b):
            row = [float(x) for x in line().split()]
            need(len(row) == d and all(-100000 <= x <= 100000 for x in row), "d demands from -100000 to 100000")
            n += 1
            gap = [x - m for x, m in zip(row, mean)]
            mean = [m + g / n for m, g in zip(mean, gap)]
            f = (n - 1) / n
            for i in range(d):
                g = gap[i] * f
                S[i] = [s + g * h for s, h in zip(S[i], gap)]
        trace = sum(S[i][i] for i in range(d))
        square = sum(x * x for r in S for x in r)
        need(trace < 1e-7 or square >= 0.6 * trace * trace, "the main direction holds at least 0.6 of the spread")
need(total <= 60000, "the sum of b * d is at most 60000")

need(AT == len(DATA), "extra lines at the end")
