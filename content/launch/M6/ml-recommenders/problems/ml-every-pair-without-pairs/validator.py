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


def floats(count, lo, hi):
    row = line().split()
    need(len(row) == count and all(lo <= float(x) <= hi for x in row), "%d numbers from %s to %s" % (count, lo, hi))
    return row


t = ints(1, 1, 60)[0]
area = wide = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 5, "five values at the start of a case")
    m, n, k = (int(x) for x in row[:3])
    need(1 <= m <= 2000 and 1 <= n <= 2000 and 1 <= k <= 8, "sizes")
    need(0 <= float(row[3]) <= 1 and 0 <= float(row[4]) <= 1, "rate or reg")
    area += m * n
    wide += n
    for _ in range(m):
        row = floats(n + 1, -1000, 1000)
        need(all(-10 <= float(x) <= 10 for x in row[:n]), "x from -10 to 10")
    floats(n + 1, -10, 10)
    for _ in range(n):
        floats(k, -3, 3)
need(area <= 100000 and wide <= 2000, "the sums over all cases are too large")

need(AT == len(DATA), "extra lines at the end")
