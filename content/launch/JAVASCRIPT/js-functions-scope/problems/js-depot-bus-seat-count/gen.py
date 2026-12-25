import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

c, q, kind = A[1], A[2], A[3]
print(c, q)
for _ in range(q):
    t = rng.choices([1, 2, 3], [6, 3, 1])[0]
    if kind == "up":
        t = 1
    if kind == "down":
        t = rng.choice([1, 2, 2, 2])
    k = 0 if t == 3 else rng.randint(0, min(c + 1, 1000))
    if kind == "full" and t == 1:
        k = rng.choice([c, c, 1, 0])
    print(t, k)
