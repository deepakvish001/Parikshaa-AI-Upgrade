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
    m, window = ints(2, 1, 50000)
    need(m >= 3 and 2 <= window <= m, "m at least 3, window from 2 to m")
    total += m
    row = line().split()
    need(len(row) == m and row[0] not in ("nan", "inf"), "m losses, the first a number")
    real = [float(v) for v in row if v not in ("nan", "inf")]
    need(all(0 <= v <= 1000000 for v in real) and real[0] >= 0.01, "losses from 0 to 1000000, the first at least 0.01")
    if len(real) == m:
        first = real[0]
        need(abs(real[-1] - first / 2) > 1e-9 * first, "the last loss is too near to the half")
        hi = lo = real[-1]
        for v in reversed(real):
            hi, lo = max(hi, v), min(lo, v)
            need(abs(hi - lo - first / 100) > 1e-9 * first, "a spread is too near to the hundredth")
need(total <= 50000, "the sum of m is at most 50000")

need(AT == len(DATA), "extra lines at the end")
