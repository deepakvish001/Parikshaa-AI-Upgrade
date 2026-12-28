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
cells = squares = 0


def reals(count, top):
    row = line().split()
    need(len(row) == count, "a row has d numbers")
    row = [float(x) for x in row]
    need(all(abs(x) <= top for x in row), "a number is out of range")
    return row


for _ in range(t):
    n, d = ints(2, 1, 20000)
    need(d <= 100, "d is at most 100")
    cells += n * d
    squares += d * d
    reals(d, 1000)
    rest = [reals(d, 10000) for _ in range(d)]
    need(all(rest[i][j] == rest[j][i] for i in range(d) for j in range(i)), "the covariance is symmetric")
    for j in range(d):
        own = rest[j][j]
        need(abs(own) < 1e-8 or own > 0.000099, "a left over variance is 0 or at least 0.0001")
        if own < 1e-8:
            need(all(abs(rest[i][j]) < 1e-6 for i in range(j, d)), "the covariance is not possible")
            continue
        top = rest[j]
        for i in range(j + 1, d):
            f = rest[i][j] / own
            if f:
                rest[i] = [a - f * b for a, b in zip(rest[i], top)]
    for _ in range(n):
        reals(d, 10)
need(cells <= 40000 and squares <= 10000, "the sums are too large")

need(AT == len(DATA), "extra lines at the end")
