import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == 0:
    n = rng.randint(1, 7)
    q = rng.randint(1, 14)
    hidden = [rng.randint(0, 6) for _ in range(n + 1)]
else:
    n = q = 30000
    hidden = [rng.randint(0, 400000) for _ in range(n + 1)]
print(n, q)
for i in range(q):
    if mode == 2:
        if i < n // 2:
            a, b = i + 2, i + 1
            print(1, a, b, hidden[b] - hidden[a])
        else:
            print(2, rng.randint(1, 100), rng.randint(1, 100))
        continue
    a, b = rng.randint(1, n), rng.randint(1, n)
    if rng.random() < 0.65:
        w = hidden[b] - hidden[a]
        if rng.random() < 0.25:
            w += rng.choice([-1, 1, 2])
        print(1, a, b, w)
    else:
        print(2, a, b)
