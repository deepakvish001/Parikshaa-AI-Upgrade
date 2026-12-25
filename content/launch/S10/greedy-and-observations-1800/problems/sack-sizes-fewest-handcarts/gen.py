import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, q, kind = A[1], A[2], A[3], A[4]
if n <= 6:
    cap = [rng.randint(1, 9) for _ in range(n)]
    cnt = [0] * k
    for _ in range(rng.randint(0, 6)):
        cnt[rng.randrange(k)] += 1
    trips = [rng.randint(1, 3) for _ in range(q)]
    if kind == "odd":
        cap = [rng.choice([3, 5, 7]) for _ in range(n)]
    elif kind == "equal":
        cap = [rng.randint(2, 8)] * n
    elif kind == "empty":
        cnt = [0] * k
    elif kind == "one":
        cnt = [0] * k
        cnt[k - 1] = rng.randint(1, 3)
else:
    cnt = [rng.randint(0, 10 ** 5) for _ in range(k)]
    cap = [rng.randint(1, 10 ** 9) for _ in range(n)]
    trips = [rng.randint(1, 10 ** 9) for _ in range(q)]
    if kind == "random":
        cap = [rng.randint(1, 10 ** 5) for _ in range(n)]
        trips = [rng.randint(1, 10 ** 6) for _ in range(q)]
    elif kind == "small":
        cap = [rng.randint(1, 1000) for _ in range(n)]
        cnt = [rng.randint(0, 100) for _ in range(min(k, 10))] + [0] * (k - min(k, 10))
        trips = [rng.randint(1, 20) for _ in range(q)]
    elif kind == "deep":
        cap = [rng.randint(5000, 6000) for _ in range(n)]
        trips = [rng.randint(1, 40) for _ in range(q)]
        cnt = [rng.randint(0, 20) for _ in range(k)]
        cnt = [cnt[j] if j <= 12 else 0 for j in range(k)]
    elif kind == "slow":
        cap = [rng.randint(1000, 1100) for _ in range(n)]
        cnt = [0] * k
        cnt[0] = 10 ** 5
        trips = [rng.randint(4, 6) for _ in range(q)]
    elif kind == "huge":
        cap = [10 ** 9] * n
        cnt = [10 ** 5] * k
        trips = [rng.randint(1, 10 ** 4) for _ in range(q)]
    elif kind == "waste":
        cap = [2 ** 20 - 1] * n
        cnt = [0] * k
        cnt[min(k - 1, 19)] = n
        cnt[0] = 10 ** 5
        trips = [rng.randint(1, 4) for _ in range(q)]
print(n, k, q)
print(*cap)
print(*cnt)
print(*trips)
