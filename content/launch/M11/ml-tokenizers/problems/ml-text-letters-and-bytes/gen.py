import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
EDGES = [0, 127, 128, 2047, 2048, 55295, 57344, 65535, 65536, 1114111]
RANGES = [(32, 126), (128, 2047), (2304, 2431), (2048, 55295), (57344, 65535), (65536, 1114111), (128512, 128591)]


def one():
    if kind == "edge":
        return min(1114111, max(0, rng.choice([e for e in EDGES if e not in (55295, 57344)]) + rng.randint(-1, 1)))
    if kind == "hindi":
        return rng.randint(2304, 2431) if rng.random() < 0.8 else 32
    if kind == "rare":
        return rng.randint(*RANGES[5])
    return rng.randint(*rng.choice(RANGES))


out = [str(t)]
for _ in range(t):
    m = n if kind in ("rare", "full") else rng.randint(1, n)
    out += [str(m), " ".join(str(one()) for _ in range(m))]
print("\n".join(out))
