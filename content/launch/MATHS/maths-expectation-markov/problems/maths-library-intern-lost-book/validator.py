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


n = ints(1, 1, 40000)[0]
P = 998244353
near = [[] for _ in range(n + 1)]
root = list(range(n + 1))


def find(v):
    while root[v] != v:
        root[v] = root[root[v]]
        v = root[v]
    return v


for _ in range(n - 1):
    a, b = ints(2, 1, n)
    need(find(a) != find(b), "the passages are not a tree")
    root[find(a)] = find(b)
    near[a].append(b)
    near[b].append(a)
pairs = [ints(2, 0, 99) for _ in range(n)]
need(all(x + y <= 99 for x, y in pairs), "x + y is above 99")
need(any(x > 0 for x, _ in pairs), "no aisle can finish")
parent = [0] * (n + 1)
order = [1]
for v in order:
    for u in near[v]:
        if u != parent[v]:
            parent[u] = v
            order.append(u)
hundred = pow(100, P - 2, P)
keep = [0] * (n + 1)
home = [0] * (n + 1)
for v in reversed(order):
    x, y = pairs[v - 1]
    degree = len(near[v])
    stay = (100 - x - y) * hundred % P
    step = stay * pow(degree, P - 2, P) % P if degree else 0
    left = 1 if degree else 1 - stay
    back = y * hundred
    for u in near[v]:
        if u != parent[v]:
            left -= step * keep[u]
            back += step * home[u]
    if v == 1:
        left -= back
    need(left % P != 0, "a division by zero modulo the prime")
    solve = pow(left % P, P - 2, P)
    keep[v] = step * solve % P
    home[v] = back * solve % P

need(AT == len(DATA), "extra lines at the end")
