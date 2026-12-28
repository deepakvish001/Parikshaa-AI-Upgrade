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
    n, goal = ints(2, 0, 120)
    need(n >= 1 and goal < n, "the goal is a square")
    total += n * n
    c = [ints(n, 0, 1000) for _ in range(n)]
    for way in (lambda i, j: c[i][j], lambda i, j: c[j][i]):
        seen, todo = {0}, [0]
        while todo:
            i = todo.pop()
            for j in range(n):
                if way(i, j) and j not in seen:
                    seen.add(j)
                    todo.append(j)
        need(len(seen) == n, "every square reaches every other one")
    need(sum(c[0]) > 0, "a token can always move")
    rest = [i for i in range(n) if i != goal]
    rows = [[(1.0 if i == j else 0.0) - c[i][j] / sum(c[i]) for j in rest] + [1.0] for i in rest]
    k = len(rest)
    for x in range(k):
        p = max(range(x, k), key=lambda r: abs(rows[r][x]))
        rows[x], rows[p] = rows[p], rows[x]
        need(abs(rows[x][x]) > 1e-9, "the steps are not too many")
        for r in range(x + 1, k):
            f = rows[r][x] / rows[x][x]
            if f:
                rows[r] = [0.0] * (x + 1) + [a - f * b for a, b in zip(rows[r][x + 1:], rows[x][x + 1:])]
    h = [0.0] * k
    for x in range(k - 1, -1, -1):
        h[x] = (rows[x][k] - sum(rows[x][j] * h[j] for j in range(x + 1, k))) / rows[x][x]
    need(all(0 < v <= 1e6 for v in h), "the steps are at most 1000000")
need(total <= 60000, "the sum of n n is at most 60000")

need(AT == len(DATA), "extra lines at the end")
