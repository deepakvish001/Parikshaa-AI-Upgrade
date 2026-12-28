import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    s = n if kind in ("full", "slow", "exact") else rng.randint(1, n)
    q = k if kind in ("full", "slow", "exact") else rng.randint(1, k)
    out.append("%d %d" % (s, q))
    for i in range(s):
        top = 100 if kind != "tiny" else 3
        a, c = rng.randint(-top, top), rng.randint(-top, top)
        if kind == "slow":
            a, c = -100, -100
        if kind == "open" and i == 0:
            a = 0
        if kind == "open" and i == s - 1:
            c = 0
        m = abs(a) + abs(c) + (1 if kind == "slow" else rng.choice([1, rng.randint(1, 5), rng.randint(1, 99)]))
        if kind != "slow":
            m *= rng.choice([1, -1])
        f = [rng.randint(900, 999) if kind == "slow" else rng.randint(-999, 999) if kind != "tiny" else rng.randint(-9, 9) for _ in range(q)]
        out.append(" ".join(map(str, [a, m, c] + f)))
print("\n".join(out))
