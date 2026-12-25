import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, m, kind = A[1], A[2], A[3]
names = ["atta", "dal", "rice", "salt", "soap", "tea", "oil", "poha", "besan", "jaggery"]
print(t)
for _ in range(t):
    n = m if kind in ("full", "big") else rng.randint(1, m)
    print(n)
    for _ in range(n):
        if kind == "big":
            q, p = 100, rng.randint(99900, 99999)
        elif kind == "round":
            q, p = rng.randint(1, 5), rng.randint(1, 100) * 50
        elif kind == "zeros":
            q, p = rng.choice([0, 0, 1]), rng.choice([0, 1, 5, 105])
        elif kind == "single":
            q, p = 1, rng.randint(1, 99999)
        else:
            q, p = rng.randint(0, 100), rng.randint(0, 99999)
        print(rng.choice(names), q, "%d.%02d" % (p // 100, p % 100))
