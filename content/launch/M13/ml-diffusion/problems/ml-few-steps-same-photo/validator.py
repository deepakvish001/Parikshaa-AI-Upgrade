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
total = days = 0


def row(count, lo=-10, hi=10):
    got = [float(v) for v in line().split()]
    need(len(got) == count and all(lo <= v <= hi for v in got), "%d values from %g to %g" % (count, lo, hi))
    return got


for _ in range(t):
    N, D, T, K = ints(4, 1, 1000)
    need(D <= 40 and K <= T, "D is at most 40 and K at most T")
    total += N * D * K
    days += T
    need(total <= 60000 and days <= 5000, "the sums stay in their limits")
    for _ in range(D + 1):
        row(D)
    share = row(T, 0.0001, 0.9999)
    need(all(p > q for p, q in zip(share, share[1:])), "the shares fall strictly")
    row(N, 0, 1)
    for _ in range(N + K * N):
        row(D)

need(AT == len(DATA), "extra lines at the end")
