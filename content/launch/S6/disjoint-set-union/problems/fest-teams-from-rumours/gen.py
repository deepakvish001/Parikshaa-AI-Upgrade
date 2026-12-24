import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
team = [rng.randint(0, 1) for _ in range(n + 1)]
for i in range(q):
    if kind == "chain":
        if i + 2 <= n and i < q - 100:
            print(rng.choice([1, 2]), i + 1, i + 2)
        else:
            print(3, 1, rng.randint(1, min(n, q)))
        continue
    t = rng.choice([1, 2, 3])
    a, b = rng.randint(1, n), rng.randint(1, n)
    if kind == "true" and t != 3:
        t = 1 + (team[a] ^ team[b])
    print(t, a, b)
