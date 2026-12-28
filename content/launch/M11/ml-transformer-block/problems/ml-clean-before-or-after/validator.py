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
sums = [0, 0, 0]


def table(rows, cols):
    for _ in range(rows):
        v = line().split()
        need(len(v) == cols and all(-100 <= float(q) <= 100 for q in v), "a row of the right width, from -100 to 100")


for _ in range(t):
    row = line().split()
    need(len(row) == 5, "T d h times eps")
    T, d, h, times = map(int, row[:4])
    need(1 <= T <= 200 and 1 <= d <= 200 and 1 <= h <= 200 and 1 <= times <= 12, "a size is out of range")
    need(1e-12 <= float(row[4]) <= 0.1, "eps out of range")
    sums = [sums[0] + T * T, sums[1] + T * d, sums[2] + d * h]
    need(max(sums) <= 40000, "the sums over all cases")
    for a, b in ((T, d), (T, T), (d, h), (h, d), (2, d), (2, d)):
        table(a, b)

need(AT == len(DATA), "extra lines at the end")
