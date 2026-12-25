import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, w, m, kind = A[1], A[2], A[3], A[4]
print(n, w, m)
print(*[1 if kind == "oneward" else rng.randint(1, w) for _ in range(n)])
for i in range(m):
    k = rng.randint(1, 10 if kind in ("tie", "calls") else 3)
    pairs = []
    for _ in range(k):
        if kind == "calls":
            a = 1
        elif kind == "tie":
            a = rng.randint(1, 2)
        elif kind == "late":
            a = 2 if i > m * 3 // 4 else 1
        else:
            a = 2 if rng.randint(1, 100) <= 15 else 1
        x = rng.randint(1, n if a == 1 else w)
        pairs += [a, x]
    print(len(pairs) // 2, *pairs)
