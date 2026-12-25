import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Extra modes (the fifth argument):
# "long-chain": questions at the exact level a route needs and one below; "sparse": many impossible trips;
# "copies": parallel flights with the cheapest first, pass level 0 and a = b.
if A[4] in ("long-chain", "sparse", "copies"):
    n, m, q, mode = A[1], A[2], A[3], A[4]
    order = list(range(1, n + 1))
    rng.shuffle(order)
    rows, asks = [], []
    if mode == "long-chain":
        rows = [(order[i], order[i + 1], rng.randint(1, 10)) for i in range(n - 1)]
        while len(rows) < m:
            u, v = rng.randint(1, n), rng.randint(1, n)
            rows.append((u, v, rng.randint(10**5, 10**6)))
        while len(asks) < q:
            i = rng.randrange(n - 4)
            j = i + rng.randint(2, 4)
            top = max(order[i + 1:j])
            asks.append((order[i], order[j], rng.choice((top - 1, top))))
    elif mode == "sparse":
        rows = [(order[i], order[i + 1], 10**6) for i in range(n - 1) if i % 20 != 19]
        asks = [(rng.randint(1, n), rng.randint(1, n), rng.choice((0, n, rng.randint(0, n)))) for _ in range(q)]
    else:
        pairs = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(m // 5)]
        for low in (1, 100, 1000, 10000, 100000):
            rows += [(u, v, rng.randint(low, low * 9)) for u, v in pairs]
        for _ in range(q):
            a, b = rng.choice(pairs)
            if rng.random() < 0.2:
                b = a
            asks.append((a, b, rng.choice((0, 0, 1, n))))
    print(n, len(rows), q)
    for r in rows + asks:
        print(*r)
    sys.exit()

n, m, q, top = A[1], A[2], A[3], A[4]
print(n, m, q)
for _ in range(m):
    print(rng.randint(1, n), rng.randint(1, n), rng.randint(1, top))
for _ in range(q):
    print(rng.randint(1, n), rng.randint(1, n), rng.randint(0, n))
