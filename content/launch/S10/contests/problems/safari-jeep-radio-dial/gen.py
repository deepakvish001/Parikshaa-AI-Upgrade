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


n, m, kind = A[1], A[2], A[3]
s, roads = 1, []
def pair():
    a, b = rng.sample(range(1, n + 1), 2)
    return a, b
if kind in ("small", "wide"):
    top = 6 if kind == "small" else 10**9
    wt = 4 if kind == "small" else 10**4
    s = rng.randint(1, top)
    for _ in range(m):
        a, b = pair()
        roads.append((a, b, rng.randint(1, wt), rng.randint(1, top)))
elif kind == "connected":
    s = rng.randint(1, 20)
    p = parents(n, "deep")
    for i in range(2, n + 1):
        roads.append((i, p[i - 2], rng.randint(1, 30), rng.randint(1, 20)))
    while len(roads) < m:
        a, b = pair()
        roads.append((a, b, rng.randint(20, 90), rng.randint(1, 20)))
elif kind == "unreachable":
    s = rng.randint(1, 9)
    for _ in range(m):
        a, b = rng.sample(range(1, n), 2)
        roads.append((a, b, rng.randint(1, 9), rng.randint(1, 9)))
elif kind == "onechannel":
    s = rng.randint(1, 10**9)
    ch = rng.randint(1, 10**9)
    for i in range(2, n + 1):
        roads.append((i - 1, i, rng.randint(1, 10**4), ch))
    while len(roads) < m:
        a, b = pair()
        roads.append((a, b, 10**4, ch))
elif kind == "swing":
    # a long line whose channels jump from one end of the dial to the other
    s = 10**9
    for i in range(2, n + 1):
        roads.append((i - 1, i, 10**4, 1 if i % 2 == 0 else 10**9))
elif kind == "trap":
    # fast first track on a far channel, slower one on the channel needed later
    s = 1
    x = 1
    k = 1
    while x + 2 <= n:
        ch = rng.randint(1000, 2000)
        far = ch + rng.randint(300, 600)
        roads.append((x, x + 1, 1, ch))
        roads.append((x, x + 1, rng.randint(2, 40), far))
        roads.append((x + 1, x + 2, 1, far))
        x += 2
    if x < n:
        roads.append((x, n, 1, 1500))
    s = 1500
elif kind == "hub":
    s = 1
    half = m // 2
    for i in range(half):
        roads.append((1, 2, rng.randint(1, 10), i + 1))
    for i in range(m - half):
        roads.append((2, 3 + i % (n - 3), 10**4, i + 1))
    roads.append((3, n, 1, 1))
    roads = roads[:m]
rng.shuffle(roads)
print(n, len(roads), s)
for r in roads:
    print(*r)
