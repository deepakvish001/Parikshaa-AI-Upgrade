import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
size = [0] * (n + 1)
for _ in range(q):
    k = rng.choices([1, 2, 3, 4], weights={"add": [8, 1, 3, 1], "take": [4, 4, 3, 1], "shift": [5, 1, 3, 4], "look": [5, 1, 8, 1]}[kind])[0]
    r = rng.randint(1, n)
    if k == 1:
        size[r] += 1
        print(1, r, rng.randint(1, 100000))
    elif k == 2:
        size[r] = max(0, size[r] - 1)
        print(2, r)
    elif k == 3:
        print(3, r, rng.randint(1, size[r] + 2))
    else:
        b = rng.randint(1, n)
        if b != r:
            size[b] += size[r]
            size[r] = 0
        print(4, r, b)
