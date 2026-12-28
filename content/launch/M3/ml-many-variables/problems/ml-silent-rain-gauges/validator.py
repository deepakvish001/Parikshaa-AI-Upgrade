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


def reals(count, holes=False):
    row = line().split()
    need(len(row) == count, "a row has d numbers")
    row = [float(x) for x in row if not (holes and x == "?")]
    need(all(abs(x) <= 10000 for x in row), "a number is out of range")
    return row


for _ in range(t):
    n, d = ints(2, 1, 10000)
    need(d <= 80, "d is at most 80")
    cells += n * d
    squares += d * d
    reals(d)
    cov = [reals(d) for _ in range(d)]
    need(all(cov[i][j] == cov[j][i] for i in range(d) for j in range(i)), "the covariance is symmetric")
    L = []
    for i in range(d):
        row = []
        for j in range(i):
            row.append((cov[i][j] - sum(a * b for a, b in zip(row, L[j]))) / L[j][j])
        left = cov[i][i] - 0.01 - sum(a * a for a in row)
        need(left > 0, "an eigenvalue is not above 0.01")
        L.append(row + [left ** 0.5])
    for _ in range(n):
        reals(d, True)
need(cells <= 30000 and squares <= 6400, "the sums are too large")

need(AT == len(DATA), "extra lines at the end")
