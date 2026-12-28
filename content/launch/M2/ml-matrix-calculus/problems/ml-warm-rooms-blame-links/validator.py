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
    n, m = ints(2, 1, 500)
    need(n <= 180, "n is at most 180")
    total += n * n + 2 * n * m
    need(total <= 60000, "the input is too large")
    rows = []
    for _ in range(n + 2 * m):
        row = [float(v) for v in line().split()]
        need(len(row) == n and all(-1000 <= v <= 1000 for v in row), "a row has a wrong length or a value out of range")
        rows.append(row)
    M = rows[:n]
    top = max(abs(v) for row in M for v in row)
    for i in range(n):
        r = max(range(i, n), key=lambda q: abs(M[q][i]))
        need(abs(M[r][i]) > 0.0001 * top, "A is safe to solve")
        M[i], M[r] = M[r], M[i]
        for q in range(i + 1, n):
            f = M[q][i] / M[i][i]
            if f:
                M[q] = [a - f * b for a, b in zip(M[q], M[i])]

need(AT == len(DATA), "extra lines at the end")
