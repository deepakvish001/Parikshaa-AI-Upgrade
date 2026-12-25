import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, V = A[1], A[2], A[3], A[4]
roads = []
T = rng.randint(V // 2, 2 * V)
if kind in ("sweep", "chain"):
    T = V
    for i in range(1, n):
        roads.append((i, i + 1, rng.randint(1, max(1, V // (2 * n))), 0, V))
elif n > 1:
    order = list(range(2, n))
    rng.shuffle(order)
    order = [1] + order + [n]
    spine = [(order[i], order[i + 1]) for i in range(n - 1)]
    if kind == "hub":
        spine = [(1 if i == 1 else n // 2 + 1, i) for i in range(2, n + 1) if i != n // 2 + 1] + [(1, n // 2 + 1)]
    for i in range(m):
        if i < len(spine) and kind != "broken":
            u, v = spine[i]
        else:
            u, v = rng.sample(range(1, n + 1), 2)
        length = rng.randint(1, max(1, V // (4 if n < 30 else 40)))
        if kind == "wide":
            o, c = 0, V
            T = V
        elif kind == "tight":
            o = rng.randint(0, V)
            c = min(V, o + length + rng.randint(0, max(1, V // 10)))
        elif kind == "lateopen":
            o = rng.randint(V // 2, V)
            c = V
        else:
            o = rng.randint(0, V // 2)
            c = rng.randint(o, V)
        roads.append((u, v, length, o, c))
    if kind != "hub":
        rng.shuffle(roads)
T = min(T, 10**9)
print(n, len(roads), T)
for r in roads:
    print(*r)
