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
    row = line().split()
    need(len(row) == 7, "seven settings")
    n, m, k = (int(v) for v in row[:3])
    need(1 <= n <= 200 and 0 <= m <= 200 and 1 <= k <= 10, "a size is out of range")
    need(all(0.1 <= float(v) <= 10 for v in row[3:6]) and 0.01 <= float(row[6]) <= 1, "a weight is out of range")
    total += n * m
    for i in range(n + m):
        r = [float(v) for v in line().split()]
        need(len(r) == (k + 5 if i < n else 5), "a row has the wrong length")
        q = r[-4:]
        need(0 <= q[0] <= 1 and 0 <= q[1] <= 1 and 0.01 <= q[2] <= 1 and 0.01 <= q[3] <= 1, "a box is out of range")
        need(all(-1000 <= v <= 1000 for v in r[:-4]) if i < n else r[0] in range(k), "a logit or a label is out of range")
need(total <= 40000, "the sum of N * M is at most 40000")

need(AT == len(DATA), "extra lines at the end")
