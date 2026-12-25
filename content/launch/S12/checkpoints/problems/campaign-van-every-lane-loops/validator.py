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


n, m = ints(2, 0, 45000)
need(1 <= n <= 30000 and n - 1 <= m, "n or m out of range")
near = [[] for _ in range(n + 1)]
seen = set()
for i in range(m):
    u, v, w = ints(3, 1, 10**6)
    need(u <= n and v <= n and u != v, "a lane has bad crossings")
    pair = (min(u, v), max(u, v))
    need(pair not in seen, "two lanes join the same crossings")
    seen.add(pair)
    near[u].append(v)
    near[v].append(u)
depth = [-1] * (n + 1)
parent = [0] * (n + 1)
used = [False] * (n + 1)
depth[1] = 0
stack = [(1, iter(near[1]))]
while stack:
    v, rest = stack[-1]
    for u in rest:
        if depth[u] < 0:
            depth[u] = depth[v] + 1
            parent[u] = v
            stack.append((u, iter(near[u])))
            break
        if u != parent[v] and depth[u] < depth[v]:
            x = v
            while x != u:
                need(not used[x], "a lane is in two loops")
                used[x] = True
                x = parent[x]
    else:
        stack.pop()
need(min(depth[1:]) >= 0, "the town is not connected")

need(AT == len(DATA), "extra lines at the end")
