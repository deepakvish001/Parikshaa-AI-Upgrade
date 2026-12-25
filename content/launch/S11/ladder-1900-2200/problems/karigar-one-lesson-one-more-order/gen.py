import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


kind = A[1]
pairs = []
if kind == "small":
    p, q = rng.randint(1, 5), rng.randint(1, 5)
    for _ in range(rng.randint(0, 10)):
        pairs.append((rng.randint(1, p), rng.randint(1, q)))
else:
    p = q = 2000
    pa, pb = perm(2000), perm(2000)
    if kind == "sparse":
        for _ in range(rng.choice([1500, 2500, 4000])):
            pairs.append((rng.randint(1, p), rng.randint(1, q)))
    elif kind == "dense":
        for _ in range(10000):
            pairs.append((rng.randint(1, p), rng.randint(1, q)))
    elif kind == "chain":
        for i in range(1999):
            pairs.append((pa[i], pb[i]))
            pairs.append((pa[i + 1], pb[i]))
    elif kind == "star":
        for i in range(2000):
            pairs.append((pa[0], pb[i]))
    elif kind == "perfect":
        for i in range(2000):
            pairs.append((pa[i], pb[i]))
        for _ in range(8000):
            pairs.append((rng.randint(1, p), rng.randint(1, q)))
    elif kind == "hall":
        for i in range(1000):
            for _ in range(5):
                pairs.append((pa[i], pb[rng.randrange(200)]))
        for i in range(1000, 2000):
            for _ in range(5):
                pairs.append((pa[rng.randrange(1000, 1200)], pb[i]))
    else:
        pairs = []
    rng.shuffle(pairs)
print(p, q, len(pairs))
for x in pairs:
    print(*x)
