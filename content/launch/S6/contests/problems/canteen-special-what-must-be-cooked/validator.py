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


n, m, k, s = ints(4, 0, 4 * 10**4)
need(n >= 1 and k <= n and 1 <= s <= n, "bad sizes")
ints(n, 1, 10**6)
near = [[] for _ in range(n + 1)]
indeg = [0] * (n + 1)
seen = set()
for _ in range(m):
    a, b = ints(2, 1, n)
    need(a != b and (a, b) not in seen, "bad or repeated need")
    seen.add((a, b))
    near[a].append(b)
    indeg[b] += 1
order = [v for v in range(1, n + 1) if indeg[v] == 0]
for v in order:
    for u in near[v]:
        indeg[u] -= 1
        if indeg[u] == 0:
            order.append(u)
need(len(order) == n, "the needs have a loop")
if k:
    r = ints(k, 1, n)
    need(len(set(r)) == k, "ready items repeat")

need(AT == len(DATA), "extra lines at the end")
