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
    n, d = ints(2, 1, 5000)
    need(d <= 60, "d is at most 60")
    total += n * d
    rows = []
    for _ in range(1 + d + n):
        row = line().split()
        need(len(row) == d and all(abs(float(x)) <= 1e6 for x in row), "d numbers a row, at most a million")
        rows.append([float(x) for x in row])
    S = rows[1:1 + d]
    need(all(S[i][j] == S[j][i] for i in range(d) for j in range(d)), "cov is symmetric")
    L = [[0.0] * d for _ in range(d)]
    for i in range(d):
        for j in range(i + 1):
            v = S[i][j] - sum(L[i][k] * L[j][k] for k in range(j))
            if i == j:
                need(v > 0, "every direction has a positive spread")
                L[i][i] = v ** 0.5
            else:
                L[i][j] = v / L[j][j]
need(total <= 20000, "the sum of n * d is at most 20000")

need(AT == len(DATA), "extra lines at the end")
