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
    n = ints(1, 1, 150)[0]
    total += n * n
    need(total <= 25000, "the sum of n * n is at most 25000")
    T = [[float(v) for v in line().split()] for _ in range(n)]
    need(all(len(row) == n and all(-10000 <= v <= 10000 for v in row) for row in T), "a row of A has a wrong length or a value out of range")
    need(all(T[i][j] == T[j][i] for i in range(n) for j in range(i)), "A is symmetric")
    L = []
    for i in range(n):
        row = []
        for j in range(i):
            row.append((T[i][j] - sum(a * b for a, b in zip(row, L[j]))) / L[j][j])
        left = T[i][i] - sum(a * a for a in row)
        need(left > 0.001 * T[i][i], "A is safely positive definite")
        L.append(row + [left ** 0.5])
    for _ in range(n):
        row = line().split()
        need(len(row) == n and all(-1000 <= float(v) <= 1000 for v in row), "a row of W has a wrong length or a value out of range")

need(AT == len(DATA), "extra lines at the end")
