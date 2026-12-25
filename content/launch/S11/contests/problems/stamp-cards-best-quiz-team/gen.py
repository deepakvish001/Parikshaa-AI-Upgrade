import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
full = (1 << k) - 1
w = [rng.randint(1, 10**6) for _ in range(k)]
if kind == "small":
    w = [rng.randint(1, 3) for _ in range(k)]
    c = [rng.randint(0, full) for _ in range(n)]
elif kind == "random":
    c = [rng.randint(0, full) for _ in range(n)]
elif kind == "sparse":
    c = [(1 << rng.randrange(k)) | (1 << rng.randrange(k)) for _ in range(n)]
elif kind == "disjoint":
    c = [1 << i if i < k else 0 for i in range(n)]
    rng.shuffle(c)
elif kind == "equal":
    c = [rng.randint(1, full)] * n
elif kind == "full":
    w = [10**6] * k
    c = [full] * n
elif kind == "zero":
    c = [0] * n
elif kind == "greedy":
    w = [rng.randint(500000, 600000) for _ in range(k)]
    top = max(range(k), key=lambda j: w[j])
    other = full ^ (1 << top)
    c = [other, other, 1 << top, 1 << top]
    c += [rng.choice([0, 1 << rng.randrange(k)]) for _ in range(n - 4)]
    rng.shuffle(c)
elif kind == "dense":
    c = []
    for _ in range(n):
        x = full
        for _ in range(2):
            x ^= x & (1 << rng.randrange(k))
        c.append(x)
elif kind == "unit":
    w = [7] * k
    c = [rng.randint(0, full) for _ in range(n)]
elif kind == "distinct":
    c = rng.sample(range(full + 1), min(n, full + 1))
    n = len(c)
else:
    c = [rng.choice([full, full >> 1]) for _ in range(n)]
print(n, k)
print(*w)
print(*c)
