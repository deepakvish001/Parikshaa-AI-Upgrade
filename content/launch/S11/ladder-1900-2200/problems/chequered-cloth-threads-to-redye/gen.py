import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, kind = A[1], A[2], A[3], A[4]
print(n, m, q)
rs = [rng.randint(0, 1) for _ in range(n)]
cs = [rng.randint(0, 1) for _ in range(m)]
for i in range(q):
    if kind == "chain":
        k = i // 2
        r, c = k % n + 1, (k + i % 2) % m + 1
        f = rng.randint(0, 1)
    else:
        r, c = rng.randint(1, n), rng.randint(1, m)
        if kind == "random":
            f = rng.randint(0, 1)
        elif kind == "allflip":
            f = 1
        elif kind == "allkeep":
            f = 0
        else:
            f = rs[r - 1] ^ cs[c - 1]
            if kind == "noisy" and rng.random() < 0.1:
                f ^= 1
        if kind == "star":
            r = 1
            f = cs[c - 1]
    print(r, c, f)
