import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, n, q, kind = A[1], A[2], A[3], A[4]
full = (1 << m) - 1
big = 10 ** 9
if kind == "huge":
    stock = [big] * m
    groups = [(rng.randint(1, 1000), rng.randint(1, full)) for _ in range(n)]
    asks = [rng.randint(1, full) for _ in range(q)]
elif kind == "single":
    stock = [big if m > 10 else rng.randint(0, 9) for _ in range(m)]
    groups = [(1, rng.randint(1, full)) for _ in range(n)]
    asks = [1 << rng.randrange(m) for _ in range(q)]
elif kind == "over":
    stock = [rng.randint(0, 4) for _ in range(m)]
    groups = [(rng.randint(1, 9), rng.randint(1, full)) for _ in range(n)]
    asks = [rng.randint(1, full) for _ in range(q)]
else:
    stock = [rng.randint(0, 9) for _ in range(m)]
    groups = []
    left = stock[:]
    for _ in range(n):
        mask = rng.randint(1, full)
        kinds = [j for j in range(m) if mask >> j & 1 and left[j] > 0]
        if not kinds:
            kinds = [j for j in range(m) if left[j] > 0]
            if not kinds:
                break
            mask |= 1 << kinds[0]
            kinds = kinds[:1]
        j = rng.choice(kinds)
        c = rng.randint(1, left[j])
        left[j] -= c
        groups.append((c, mask))
    if not groups:
        stock[0] += 1
        groups = [(1, 1)]
    asks = [rng.randint(1, full) for _ in range(q)]
print(m, len(groups), len(asks))
print(*stock)
for c, mask in groups:
    print(c, mask)
print(*asks)
