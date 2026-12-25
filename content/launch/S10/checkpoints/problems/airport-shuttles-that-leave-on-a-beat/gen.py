import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, r, kind = A[1], A[2], A[3]
total = A[4]
routes = []
def rand_route(k, pmax, tmax):
    return (rng.randint(1, pmax), [rng.randint(1, n) for _ in range(k)], [rng.randint(1, tmax) for _ in range(k - 1)])
if kind == "random" or kind == "slow":
    k = max(2, total // r)
    for j in range(r):
        pm = 10**9 if kind == "slow" else max(2, A[5] if len(A) > 5 else 20)
        routes.append(rand_route(k, pm, A[6] if len(A) > 6 else 10))
elif kind == "chain":
    order = [1] + rng.sample(range(2, n), n - 2) + [n]
    for j in range(min(r, n - 1)):
        routes.append((10**9 - j, [order[j], order[j + 1]], [rng.randint(1, 10**4)]))
elif kind == "long":
    order = [1] + rng.sample(range(2, n), n - 2) + [n]
    routes.append((rng.randint(1, 100), order[:], [rng.randint(1, 10**4) for _ in range(n - 1)]))
    for j in range(r - 1):
        routes.append(rand_route(2, 10**9, 10**4))
elif kind == "loop":
    k = max(2, total - 2 * (r - 1))
    routes.append((rng.randint(1, 9), [(i % (n - 1)) + 1 for i in range(k)], [rng.randint(1, 5) for _ in range(k - 1)]))
    for j in range(r - 1):
        routes.append((rng.randint(1, 10**9), [rng.randint(1, n - 1), n], [rng.randint(1, 10**4)]))
elif kind == "hub":
    for j in range(r):
        a = rng.randint(2, n)
        routes.append((rng.randint(1, 10**9), [1, a, n] if rng.random() < 0.5 else [1, a], None))
        p, s, _ = routes[-1]
        routes[-1] = (p, s, [rng.randint(1, 10**4) for _ in range(len(s) - 1)])
else:
    for j in range(r):
        p, s, t = rand_route(max(2, total // r), 30, 9)
        routes.append((p, [x if x != n else 1 for x in s], t))
print(n, len(routes))
for p, s, t in routes:
    print(p, len(s))
    print(*s)
    print(*t)
