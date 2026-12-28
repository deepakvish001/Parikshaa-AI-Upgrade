import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind = A[0], A[1], A[2]
out = [str(t)]
for _ in range(t):
    if kind == "big":
        d, h, L, E = rng.randint(9000, 20000), rng.randint(9000, 20000), rng.randint(60, 200), rng.randint(500, 2000)
        k, shared, tokens = rng.randint(1, 16), rng.randint(10**9, 10**12), rng.randint(1000, 100000)
        M = rng.randint(1, 2000)
    else:
        d, h, L, E = rng.randint(1, 9), rng.randint(1, 9), rng.randint(1, 4), rng.randint(1, 14)
        k, shared, tokens = rng.randint(1, E), rng.randint(0, 300), rng.randint(1, 9)
        M = rng.randint(1, 16)
    if kind == "crowd":
        M = E + rng.randint(0, 5)
    if kind == "single":
        M = 1
    w = rng.choice([1, 2, 4, 8])
    P = 2 * d * h + d + h
    base = w * (shared + L * d * E)
    slot = w * L * P
    q = rng.randint(0, E + 1)
    mem = base + q * slot
    if kind in ("edge", "big"):
        mem += rng.choice([-1, 0, 0, 1])
    else:
        mem += rng.randint(0, slot - 1)
    out.append(" ".join(map(str, [d, h, L, E, k, shared, w, M, tokens, max(1, min(mem, 10**18))])))
print("\n".join(out))
