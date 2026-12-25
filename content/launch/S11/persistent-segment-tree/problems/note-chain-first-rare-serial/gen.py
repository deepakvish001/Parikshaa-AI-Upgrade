import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def parents(n, kind="random"):
    # parent of node 2..n (node 1 is the root), every parent smaller than its child
    if kind == "path":
        return list(range(1, n))
    if kind == "star":
        return [1] * (n - 1)
    if kind == "binary":
        return [i // 2 for i in range(2, n + 1)]
    if kind == "deep":
        return [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
    return [rng.randint(1, i - 1) for i in range(2, n + 1)]


n, q, t, kind = A[1], A[2], A[3], A[4]
t = min(t, n)
if kind == "star":
    p = parents(n, "star")
elif kind == "binary":
    p = parents(n, "binary")
elif kind in ("down", "cycle", "path"):
    p = parents(n, "path")
elif kind == "comb":
    p = [i - 1 if i <= n // 2 else rng.randint(max(1, n // 2 - 5), n // 2) for i in range(2, n + 1)]
else:
    p = parents(n, "random" if kind == "random" else "deep")
p = [0, 0] + p
if kind == "down":
    s = [0] + [max(1, (n - i) // t + 1) for i in range(n)]
    s = [min(v, n) for v in s]
elif kind == "cycle":
    s = [0] + [i % max(1, n // (3 * t)) + 1 for i in range(n)]
else:
    most = max(1, min(n, rng.choice([2, 3, 5, 2 * n // (t + 1) + 1])))
    s = [0] + [rng.randint(1, most) for _ in range(n)]
print(n, q, t)
print(*s[1:])
if n > 1:
    print(*p[2:])

left, right, low = [0], [0], [0]


def put(old, lo, hi, pos, value):
    node = len(low)
    left.append(left[old])
    right.append(right[old])
    low.append(value)
    if lo < hi:
        mid = (lo + hi) // 2
        if pos <= mid:
            left[node] = put(left[old], lo, mid, pos, value)
        else:
            right[node] = put(right[old], mid + 1, hi, pos, value)
        low[node] = min(low[left[node]], low[right[node]])
    return node


children = [[] for _ in range(n + 1)]
for i in range(2, n + 1):
    children[p[i]].append(i)
root, depth = [0] * (n + 1), [0] * (n + 1)
seen = [[] for _ in range(n + 1)]
stack = [1]
while stack:
    v = stack.pop()
    if v < 0:
        seen[s[-v]].pop()
        continue
    depth[v] = depth[p[v]] + 1
    seen[s[v]].append(depth[v])
    root[v] = root[p[v]]
    if len(seen[s[v]]) >= t:
        root[v] = put(root[p[v]], 1, n + 1, s[v], seen[s[v]][-t])
    stack.append(-v)
    stack.extend(children[v])

last = 0
for _ in range(q):
    v = rng.randint(1, n)
    if kind in ("down", "cycle", "path", "comb") and rng.random() < 0.8:
        v = n - rng.randint(0, min(n - 1, 5))
    m = rng.randint(1, depth[v])
    roll = rng.random()
    if roll < 0.2 or (kind in ("down", "cycle") and roll < 0.85):
        m = depth[v] - rng.randint(0, min(3, depth[v] - 1))
    print(v ^ last, m ^ last)
    node, lo, hi = root[v], 1, n + 1
    while lo < hi:
        mid = (lo + hi) // 2
        if low[left[node]] < depth[v] - m + 1:
            node, hi = left[node], mid
        else:
            node, lo = right[node], mid + 1
    last = lo
