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


t = ints(1, 1, 40)[0]
for _ in range(t):
    row = line().split()
    need(len(row) == 7 and row[6] in ("keep", "reset", "blend"), "n m b T k c mode")
    n, m, b, T, k, c = map(int, row[:6])
    need(1 <= b <= n <= 1500 and 1 <= m <= 20 and 1 <= k <= 50 and k <= T <= 6000 and 1 <= c <= 200, "sizes in range")
    lr, beta, a = map(float, line().split())
    need(0 < lr and lr * m <= 1.5 + 1e-9 and 0 <= beta <= 0.95 and 0 < a <= 1, "lr, beta and a in range")
    for _ in range(n):
        row = [float(v) for v in line().split()]
        need(len(row) == m + 1 and all(abs(v) <= 1 for v in row[:m]) and abs(row[m]) <= 10, "m features and a target")
    row = [float(v) for v in line().split()]
    need(len(row) == m and all(abs(v) <= 10 for v in row), "m start weights")
    row = [float(v) for v in line().split()]
    need(len(row) == c and all(0 < v and v * lr <= 1.9 for v in row), "c curvatures")

need(AT == len(DATA), "extra lines at the end")
