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


n, m, r = ints(3, 0, 10**6)
need(2 <= n <= 20000 and 1 <= m <= 50000, "n or m out of range")
t = ints(n - 1, 1, 1000)
out = [[] for _ in range(n + 1)]
seen = set()
for _ in range(m):
    a, b = ints(2, 1, n)
    need(a < b, "a path must go to a larger mark")
    need((a, b) not in seen, "the same path twice")
    seen.add((a, b))
    out[a].append(b)
cost = [0.0] * (n + 1)
good = [0.0] * (n + 1)
good[n] = 1.0
for v in range(n - 1, 0, -1):
    if out[v]:
        cost[v] = t[v - 1] + sum(cost[u] for u in out[v]) / len(out[v])
        good[v] = sum(good[u] for u in out[v]) / len(out[v])
    else:
        cost[v] = r
need(good[1] > 1e-10, "mark n is almost never reached")
best = cost[1] / good[1]
while True:
    for v in range(n - 1, 0, -1):
        if out[v]:
            c = t[v - 1] + sum(cost[u] for u in out[v]) / len(out[v])
            g = sum(good[u] for u in out[v]) / len(out[v])
            if v > 1 and c - r >= g * best:
                c, g = r, 0.0
            cost[v], good[v] = c, g
        else:
            cost[v], good[v] = r, 0.0
    value = cost[1] / good[1]
    if value >= best * (1 - 1e-12):
        break
    best = value
need(best <= 10**9, "the answer is above 1e9")

need(AT == len(DATA), "extra lines at the end")
