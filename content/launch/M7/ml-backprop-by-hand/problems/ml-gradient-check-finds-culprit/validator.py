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


def reals(count, top):
    row = line().split()
    need(len(row) == count, "a row has the wrong length")
    need(all(-top <= float(v) <= top for v in row), "a number is out of range")


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 6, "six numbers start a case")
    n, d, h, k = (int(v) for v in head[:4])
    need(1 <= n <= 600 and 1 <= d <= 30 and 1 <= h <= 30 and 1 <= k <= 10, "a size is out of range")
    need(0.001 <= float(head[4]) <= 0.005 and 0.05 <= float(head[5]) <= 0.5, "eps or limit is out of range")
    total += n
    for rows, cols in ((n, d), (n, k), (d, h), (1, h), (h, k), (1, k)):
        for _ in range(rows):
            reals(cols, 10)
    for rows, cols in ((d, h), (1, h), (h, k), (1, k)):
        for _ in range(rows):
            reals(cols, 1000000)
need(total <= 1000, "the sum of n is at most 1000")

need(AT == len(DATA), "extra lines at the end")
