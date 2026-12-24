import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, conn = A[1], A[2], A[3]
if n == 1:
    print(1, 0)
else:
    out = []
    if conn == 1:
        for i in range(2, n + 1):
            out.append((rng.randint(1, i - 1), i))
    while len(out) < m:
        u, v = rng.sample(range(1, (n if conn else n - 1) + 1), 2) if n > 2 or conn else (1, 1)
        if u == v:
            break
        out.append((u, v))
    rng.shuffle(out)
    print(n, len(out))
    for u, v in out:
        print(u, v, rng.randint(1, A[4]))
