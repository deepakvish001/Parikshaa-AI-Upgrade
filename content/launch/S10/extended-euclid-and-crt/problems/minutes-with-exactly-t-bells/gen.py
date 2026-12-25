import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

T, kind = A[1], A[2]
TOP = 10**18


def pick_t(k):
    return rng.choice([0, 1, k, rng.randint(0, k), rng.randint(0, k)])


print(T)
for _ in range(T):
    if kind == "small":
        k = rng.randint(1, 6)
        L = rng.choice([0, rng.randint(0, 60)])
        R = L + rng.randint(0, 120)
        top = rng.choice([3, 6, 12, 30])
        hidden = rng.randint(L, R)
        rows = []
        for _ in range(k):
            p = rng.randint(1, top)
            rows.append((p, hidden % p if rng.random() < 0.6 else rng.randrange(p)))
        t = pick_t(k)
    elif kind in ("tiny", "tiny_zero"):
        k = 15
        L, R = rng.randint(0, 1000), TOP - rng.randint(0, 1000)
        rows = []
        for _ in range(k):
            p = rng.choice([1, 2, 3, 4, 6, 12])
            rows.append((p, 0 if kind == "tiny_zero" else rng.randrange(p)))
        t = pick_t(k)
    elif kind == "primes":
        k = 15
        L, R = rng.randint(0, TOP // 2), rng.randint(TOP // 2, TOP)
        rows = [(p, rng.randrange(p)) for p in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47)]
        t = rng.randint(0, 6)
    elif kind == "huge":
        k = rng.randint(2, 6)
        L, R = 0, TOP
        hidden = rng.randint(0, TOP)
        rows = []
        for _ in range(k):
            p = rng.randint(3 * 10**8, rng.choice([10**9, TOP]))
            rows.append((p, hidden % p))
        t = rng.choice([1, 2, k - 1, k])
    elif kind == "big_pairs":
        k = 10
        L, R = 0, TOP
        rows = []
        for _ in range(k):
            p = rng.randint(2 * 10**9, 4 * 10**9)
            rows.append((p, rng.randrange(p)))
        hidden = rng.randint(0, TOP)
        rows[0] = (rows[0][0], hidden % rows[0][0])
        rows[1] = (rows[1][0], hidden % rows[1][0])
        t = rng.choice([1, 2])
    elif kind == "edge_out":
        k, t, L, R = 1, 0, 0, TOP
        rows = [(TOP, 3)]
    elif kind == "all_ring":
        k = 15
        L, R = 0, TOP
        rows = [(1, 0)] * k
        t = rng.choice([0, 7, 8, 15])
    print(k, t, L, R)
    for row in rows:
        print(*row)
