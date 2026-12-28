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
sn = sq = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 6, "n, d, q, lam, gamma, depth")
    n, d, q, depth = int(row[0]), int(row[1]), int(row[2]), int(row[5])
    lam, gamma = float(row[3]), float(row[4])
    need(1 <= n <= 5000 and 1 <= q <= 5000 and 1 <= d <= 8 and 0 <= depth <= 6, "sizes in range")
    need(0 <= lam <= 100 and 0 <= gamma <= 1000 and lam * 2 == int(lam * 2) and gamma * 2 == int(gamma * 2), "lam and gamma are multiples of 0.5")
    sn += n
    sq += q
    ints(d, 0, 1)
    for _ in range(n):
        v = ints(d + 2, -100, 1000)
        need(min(v[:d]) >= 0 and v[d] <= 100 and 1 <= v[d + 1] <= 5, "x from 0, g up to 100, h from 1 to 5")
    for _ in range(q):
        ints(d, 0, 1000)
need(sn <= 5000 and sq <= 5000, "the sums of n and q are at most 5000")

need(AT == len(DATA), "extra lines at the end")
