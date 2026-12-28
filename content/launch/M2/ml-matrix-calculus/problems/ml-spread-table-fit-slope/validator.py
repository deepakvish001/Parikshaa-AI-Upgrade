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
    n, d = ints(2, 1, 1000)
    need(d <= 100, "d is at most 100")
    total += n * d + d * d
    need(total <= 60000, "the input is too large")
    for _ in range(n + 1):
        row = [float(v) for v in line().split()]
        need(len(row) == d and all(-10000 <= v <= 10000 for v in row), "a row has a wrong length or a value out of range")
    S = [[float(v) for v in line().split()] for _ in range(d)]
    need(all(len(row) == d for row in S), "S has d numbers in a row")
    need(all(S[i][j] == S[j][i] for i in range(d) for j in range(i)), "S is symmetric")
    need(all(0.000001 <= S[i][i] <= 100000 for i in range(d)), "a diagonal cell is out of range")
    L = []
    for i in range(d):
        row = []
        for j in range(i):
            row.append((S[i][j] - sum(a * b for a, b in zip(row, L[j]))) / L[j][j])
        left = S[i][i] - sum(a * a for a in row)
        need(left > 0.0001 * S[i][i], "S is safely positive definite")
        L.append(row + [left ** 0.5])

need(AT == len(DATA), "extra lines at the end")
