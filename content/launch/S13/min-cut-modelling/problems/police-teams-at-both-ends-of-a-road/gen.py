import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, r, topa, topp, topq, kind = A[1:8]
busy, rules = [], []


def pay(top):
    return rng.randint(max(1, top // 3), top)


cost = []
for i in range(n):
    a = rng.randint(topa // 3, topa)
    extra = rng.choice([0, 1, topa // 3, topa, 2 * topa])
    cost.append((a, min(10**9, a + rng.randint(0, extra))))
if kind == "cycle":
    # one odd ring, the rest hangs on it
    ring = n if n % 2 else n - 1
    for i in range(1, ring + 1):
        busy.append((i, i % ring + 1, pay(topp)))
elif kind == "clique":
    group = min(n, max(3, int((2 * m) ** 0.5) + 1))
    for u in range(1, group + 1):
        for v in range(u + 1, group + 1):
            busy.append((u, v, pay(topp)))
elif kind == "star":
    for v in range(2, n + 1):
        busy.append((1, v, pay(topp)))
elif kind == "triangles":
    for i in range(1, n - 1, 3):
        busy += [(i, i + 1, pay(topp)), (i + 1, i + 2, pay(topp)), (i + 2, i, pay(topp))]
elif kind == "same":
    cost = [(topa, topa)] * n
elif kind == "dear":
    cost = [(a, min(10**9, a * 3 + topa)) for a, _ in cost]
elif kind == "cheap":
    cost = [(a // 10, a // 10 + rng.randint(0, 1)) for a, _ in cost]
elif kind == "leaders":
    # cheap workers under dear leaders
    cost = [(topa, topa) if i < n // 3 + 1 else (topa // 5, topa // 5 + rng.randint(0, 2)) for i in range(n)]
    for v in range(n // 3 + 2, n + 1):
        if len(rules) < r:
            rules.append((rng.randint(1, n // 3 + 1), v, pay(topq)))
busy = busy[:m]
while len(busy) < m:
    u, v = rng.sample(range(1, n + 1), 2)
    if kind == "sides" and (u <= n // 2) == (v <= n // 2):
        continue
    busy.append((u, v, topp if kind == "same" else pay(topp)))
while len(rules) < r:
    u, v = rng.sample(range(1, n + 1), 2)
    rules.append((u, v, topq if kind == "same" else pay(topq)))
rng.shuffle(busy)
rng.shuffle(rules)
print(n, m, r)
for row in cost + busy + rules:
    print(*row)
