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
leaves = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 4, "kind, p, n and L")
    kind, p, n, L = row[0], float(row[1]), int(row[2]), int(row[3])
    need(kind in ("squared", "absolute", "pinball", "huber", "logistic"), "a known kind")
    need(1 <= n <= 25000 and 1 <= L <= 10000, "n and L in their limits")
    if kind == "pinball":
        need(1 <= p <= 99 and p == int(p), "a whole percent")
    elif kind == "huber":
        need(0.01 <= p <= 100, "delta from 0.01 to 100")
    else:
        need(p == 0, "p is 0 here")
    y = [float(x) for x in line().split()]
    F = [float(x) for x in line().split()]
    need(len(y) == n and len(F) == n, "n values")
    need(all(-1000 <= x <= 1000 for x in y + F), "values from -1000 to 1000")
    if kind == "logistic":
        need(all(x in (0, 1) for x in y), "y is 0 or 1")
        need(all(abs(x) <= 10 or abs(x) >= 100 for x in F), "F small or very large")
    ints(n, 0, L - 1)
    total += n
    leaves += L
need(total <= 25000 and leaves <= 10000, "sums in their limits")

need(AT == len(DATA), "extra lines at the end")
