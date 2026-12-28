import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    N = n if kind == "full" else rng.randint(1, n)
    top = 8192 if kind in ("full", "big") else 60
    f = rng.choice([4, 8, 16]) if kind == "full" else rng.choice([1, 2, 3, 4, 5, 8])
    if kind == "big":
        f = rng.choice([1, 2])
    p = 1 if kind == "big" else rng.randint(1, 4)
    L = rng.randint(1, 6)
    blocks = [rng.randint(0, 4) for _ in range(L)]
    if not any(blocks):
        blocks[rng.randrange(L)] = 1
    heads, size = rng.randint(1, 16), rng.choice([1, 2, 4])
    room = rng.randint(1, 10 ** 12) if kind in ("full", "big") else rng.randint(1, 10 ** rng.randint(2, 8))
    out.append("%d %d %d %d %d %d %d %d" % (N, f, rng.randint(1, 16), p, L, heads, size, room))
    out.append(" ".join(map(str, blocks)))
    for _ in range(N):
        H, W = rng.randint(1, top), rng.randint(1, top)
        if kind == "near":
            # one short of, at and one past a multiple
            H = max(1, f * p * rng.randint(1, 8) + rng.randint(-1, 1))
            W = max(1, f * 2 ** rng.randint(0, 5) + rng.randint(-1, 1))
        out.append("%d %d" % (H, W))
print("\n".join(out))
