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
    head = line().split()
    need(len(head) == 2, "n and tol")
    n, tol = int(head[0]), float(head[1])
    need(1 <= n <= 250 and 0.001 <= tol <= 0.5, "n or tol out of range")
    total += n * n
    K = []
    for _ in range(n):
        row = [float(v) for v in line().split()]
        need(len(row) == n and all(-1000 <= v <= 1000 for v in row), "n values from -1000 to 1000")
        K.append(row)
    gap = max(abs(K[i][j] - K[j][i]) for i in range(n) for j in range(n))
    need(abs(gap - tol) > 1e-7, "the gap is too near to tol")
need(total <= 62500, "the sum of n * n is at most 62500")

need(AT == len(DATA), "extra lines at the end")
