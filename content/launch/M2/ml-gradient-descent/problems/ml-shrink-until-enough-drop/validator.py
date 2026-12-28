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
    row = line().split()
    need(len(row) == 7, "seven values")
    n, d, p, most = int(row[0]), int(row[1]), int(row[2]), int(row[6])
    s0, q, c = float(row[3]), float(row[4]), float(row[5])
    need(1 <= n <= 200 and 1 <= d <= 6 and 1 <= p <= 4000 and 0 <= most <= 60, "a size is out of range")
    need(0.01 <= s0 <= 1000 and 0.1 <= q <= 0.9 and 0.01 <= c <= 0.9, "s0, q or c is out of range")
    total += p
    for i in range(n + p):
        r = line().split()
        need(len(r) == (d + 1 if i < n else d) and all(-10 <= float(x) <= 10 for x in r), "values from -10 to 10")
need(total <= 4000, "the sum of p is at most 4000")

need(AT == len(DATA), "extra lines at the end")
