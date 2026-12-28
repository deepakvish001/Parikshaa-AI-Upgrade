import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    if kind == "small":
        L, H, S, top, room = rng.randint(1, 4), rng.randint(1, 5), rng.randint(1, 9), 50, rng.randint(1, 3)
    elif kind == "tight":
        L, H, S, top, room = rng.randint(90, 128), rng.randint(60, 128), rng.randint(100, 256), 300, rng.randint(1, 900)
    else:
        L, H, S, top, room = rng.randint(1, 128), rng.randint(1, 128), rng.choice([32, 64, 96, 128, 256]), 100000, rng.randint(1, 1000000)
    if kind == "full":
        L, H, S = 128, 128, 256
    bits = rng.choice([4, 8, 16, 32])
    out.append("%d %d %d %d %d %d" % (L, H, S, bits, m, room))
    out.append(" ".join(str(rng.randint(1, top)) for _ in range(m)))
print("\n".join(out))
