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
size = 0
for _ in range(t):
    p = line().split()
    need(len(p) == 6, "six numbers for the rules")
    m, total, deep, a, b = (int(v) for v in p[:5])
    need(1 <= m <= 20000 and 2 <= total <= 50000 and 0 <= deep <= 50, "m, total and max_depth")
    need(1 <= a <= 50000 and 1 <= b <= 50000 and 0 <= float(p[5]) <= 100, "min_rows, min_part and min_fall")
    size += m
    for _ in range(m):
        p = line().split()
        need(len(p) == 6, "six numbers for a pile")
        d, n, nl = (int(v) for v in p[:3])
        need(0 <= d <= 50 and 2 <= n <= total and 1 <= nl < n, "depth, rows and left_rows")
        need(all(0 <= float(v) <= 100 for v in p[3:]), "mixes from 0 to 100")
need(size <= 20000, "the sum of m is at most 20000")

need(AT == len(DATA), "extra lines at the end")
