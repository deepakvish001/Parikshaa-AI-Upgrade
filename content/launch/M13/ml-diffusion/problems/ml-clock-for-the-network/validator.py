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


t = ints(1, 1, 60)[0]
total = size = 0
for _ in range(t):
    N, C, H, W, d, P = ints(6, 1, 10000)
    need(max(N, C, H, W, d) <= 64 and d >= 2 and P >= 2, "sizes inside their limits")
    total += N * C * H * W
    size += d * C
    ints(N, 0, 1000)
    for i in range(d + N):
        row = line().split()
        need(len(row) == (2 * C if i < d else C * H * W) and all(-10 <= float(x) <= 10 for x in row), "a full row of values from -10 to 10")
need(total <= 20000, "at most 20000 map numbers")
need(size <= 10000, "the sum of d * C is at most 10000")

need(AT == len(DATA), "extra lines at the end")
