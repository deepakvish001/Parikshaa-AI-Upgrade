import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
big = 10**5
def span():
    a, b = rng.randint(1, n), rng.randint(1, n)
    return (min(a, b), max(a, b))
if kind == "random":
    trips = [span() + (rng.randint(1, 4),) for _ in range(q)]
    h = [rng.randint(0, 6) for _ in range(n)]
elif kind == "zero":
    trips = [span() + (rng.randint(1, 4),) for _ in range(q)]
    h = [0] * n
elif kind == "exact":
    trips = [span() + (rng.randint(1, 3),) for _ in range(q)]
    h = [0] * n
    for l, r, v in trips:
        for i in range(l - 1, r):
            h[i] += v
elif kind == "over":
    trips = [span() + (rng.randint(1, 3),) for _ in range(q)]
    h = [0] * n
    for l, r, v in trips:
        for i in range(l - 1, r):
            h[i] += v
    h[rng.randrange(n)] += 1
elif kind == "points":
    trips = []
    for _ in range(q):
        a = rng.randint(1, n)
        trips.append((a, a, rng.randint(1, 5)))
    h = [rng.randint(0, 3) for _ in range(n)]
elif kind == "wide":
    trips = [(rng.randint(1, max(1, n // 20)), rng.randint(n - n // 20, n), rng.randint(1, big)) for _ in range(q)]
    h = [rng.randint(0, 10**9) for _ in range(n)]
elif kind == "narrow":
    trips = []
    for _ in range(q):
        a = rng.randint(1, n)
        trips.append((a, min(n, a + rng.randint(0, 50)), rng.randint(1, big)))
    h = [rng.randint(0, 10**6) for _ in range(n)]
    for i in range(0, n, 97):
        h[i] = 0
elif kind == "huge":
    trips = [(1, n, big) for _ in range(q)]
    h = [10**9] * n
    h[-1] = min(10**9, q * big)
elif kind == "right":
    trips = []
    for j in range(q):
        a = rng.randint(n // 2 + 1, n)
        trips.append((a, n, big))
    trips[-1] = (1, n // 2, big)
    h = [big] * n
elif kind == "tail":
    trips = [(1, n, 1) for _ in range(q)]
    h = [q] * n
elif kind == "cross":
    trips = []
    for j in range(q):
        a = 1 + j % n
        trips.append((1, a, 40000) if j % 2 else (n - a + 1, n, 40000))
    h = [rng.randint(10**8, 10**8 + 1000) for _ in range(n)]
print(n, q)
print(*h)
for t in trips:
    print(*t)
