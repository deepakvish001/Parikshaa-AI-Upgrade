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
    need(len(row) == 5, "n, k, a, b and lid")
    n, k, a, b, lid = int(row[0]), int(row[1]), float(row[2]), float(row[3]), float(row[4])
    need(1 <= n <= 30000 and 1 <= k <= 5, "n and k in range")
    need(-10 <= a < b <= 10 and 0 < lid <= 1000000, "a below b, lid above 0")
    total += n
    c = [float(x) for x in line().split()]
    need(len(c) == k and all(abs(x) <= 100000 for x in c), "k coefficients")
    u = [float(x) for x in line().split()]
    v = [float(x) for x in line().split()]
    need(len(u) == n and len(v) == n and all(0 <= x < 1 for x in u + v), "n numbers from 0 to below 1, twice")
    for p, q in zip(u, v):
        x = a + (b - a) * p
        w = sum(z * x ** i for i, z in enumerate(c))
        need(w > -1e-8, "the weight is never negative")
        need(abs(w - lid) >= 1e-6 and abs(w - lid * q) >= 1e-6, "no spin on the edge")
need(total <= 30000, "the sum of n is at most 30000")

need(AT == len(DATA), "extra lines at the end")
