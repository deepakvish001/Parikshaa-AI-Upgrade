import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
for _ in range(q):
    if kind == "tiny":
        first, s = rng.randint(1, 12), rng.randint(0, 30)
    elif kind == "small":
        first, s = rng.randint(1, 1200), rng.randint(0, 4000)
    elif kind == "edge":
        p = 10 ** rng.randint(1, 4)
        first = max(1, p - rng.randint(0, 4)); d = len(str(first))
        s = max(0, (p - first) * d + rng.choice([-1, 0, 1, d, d + 1, d + 2, 40]))
    elif kind == "big":
        first, s = rng.randint(1, 10**15), rng.randint(0, 10**15)
    elif kind == "power":
        k = rng.randint(1, 15)
        first = max(1, 10**k - rng.randint(0, 3)); d = len(str(first))
        s = min(10**15, max(0, (10**k - first) * d + rng.choice([0, d, d + 1, d + 2, 10**6, 5 * 10**14])))
    elif kind == "nines":
        k = rng.choice([13, 14, 15])
        first = 10**k - rng.randint(1, 2)
        s = rng.choice([k * (10**k - first), k, 10**15, rng.randint(0, 200)])
    elif kind == "lengths":
        first = rng.randint(1, 30)
        total, lo, d = 0, first, len(str(first))
        stop = rng.randint(d, 13)
        while d <= stop:
            total += (10**d - lo) * d
            lo = 10**d; d += 1
        s = max(0, total + rng.choice([-1, 0, 1, d - 1, d]))
    else:
        first, s = rng.choice([1, 2, 9, 10, 99, 10**15]), rng.choice([10**15, 10**15 - 1])
    print(first, s)
