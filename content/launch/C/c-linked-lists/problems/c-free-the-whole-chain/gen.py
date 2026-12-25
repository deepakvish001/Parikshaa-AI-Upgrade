import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, q, kind = A[1], A[2], A[3]
print(r, q)
size = [0] * r
for j in range(q):
    i = rng.randrange(r)
    cut = rng.randint(1, 3) == 1
    if kind == "grow":
        cut = j == q - 1
    if kind == "flip":
        cut = j % 2 == 1
    if kind == "bulk":
        cut = j % 200 == 199
    if cut:
        k = 0 if kind in ("zero", "bulk", "flip") else rng.choice([0, 1, max(0, size[i] - 1), size[i], size[i] + 1, rng.randint(0, size[i])])
        size[i] = min(size[i], k)
        print("K", i + 1, k)
    else:
        size[i] += 1
        print("A", i + 1, rng.randint(1, 10**6 if kind == "wide" else 9))
