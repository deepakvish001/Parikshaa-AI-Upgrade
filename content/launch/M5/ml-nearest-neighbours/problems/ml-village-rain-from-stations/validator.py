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
total = 0
for _ in range(t):
    n, d, p, m, k = ints(5, 1, 5000)
    need(d <= 3 and p <= 4 and m <= 2000 and k <= n, "d, p, m or k is too large")
    total += n * m
    for _ in range(n):
        row = line().split()
        need(len(row) == d + p, "a station has d + p numbers")
        need(all(0 <= int(x) <= 10000 for x in row[:d]), "a place is from 0 to 10000")
        need(all(-1000 <= float(x) <= 1000 for x in row[d:]), "a reading is from -1000 to 1000")
    for _ in range(m):
        ints(d, 0, 10000)
need(total <= 1000000, "the sum of n * m is at most 1000000")

need(AT == len(DATA), "extra lines at the end")
