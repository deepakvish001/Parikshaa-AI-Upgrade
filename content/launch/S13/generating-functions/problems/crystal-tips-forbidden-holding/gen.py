import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, t, n = A[1], A[2], A[3]
rows = []
for _ in range(t):
    m = rng.randint(1, n) if kind in ("small", "exact") else n
    k, r = rng.randint(1, m), rng.randint(1, A[4])
    if kind == "exact":
        # every atom that is not a tip could hold exactly r
        x = rng.randint(1, max(1, (n - 1) // r))
        m = r * x + 1
        k = m - x
        if m > n:
            m, k = 1, 1
    elif kind == "tips":
        # as many holders as A[5] says, in percent
        k = max(1, m - m * A[5] // 100)
    rows.append((m, k, r))
print(t)
for row in rows:
    print(*row)
