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
    head = line().split()
    need(len(head) == 4, "n d q tube")
    n, d, q = map(int, head[:3])
    need(1 <= d <= 8 and 8 * (d + 1) <= n <= 20000 and 1 <= q <= 500, "n, d and q are in range")
    need(0.1 <= float(head[3]) <= 2, "tube is in range")
    total += n * d
    rows = []
    for _ in range(n):
        row = [float(v) for v in line().split()]
        need(len(row) == d + 1 and 0 <= row[d] <= 5000 and all(0 <= v <= 2000 for v in row[:d]), "d numbers and a rent")
        rows.append(row)
    for j in range(d):
        need(len(set(r[j] for r in rows)) > 1, "no column is constant")
    for _ in range(q):
        row = [float(v) for v in line().split()]
        need(len(row) == d and all(0 <= v <= 2000 for v in row), "d numbers")
need(total <= 60000, "the sum of n * d is at most 60000")

need(AT == len(DATA), "extra lines at the end")
