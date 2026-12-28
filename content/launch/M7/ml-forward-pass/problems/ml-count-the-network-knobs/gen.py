import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, layers, top, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = layers if kind in ("full", "huge") else rng.randint(1, layers)
    if kind == "huge":
        sizes = [rng.randint(top * 9 // 10, top) for _ in range(m + 1)]
        n = rng.randint(9000000, 10000000)
    elif kind == "full":
        sizes = [rng.randint(1, top) for _ in range(m + 1)]
        n = rng.randint(1, 10000000)
    else:
        sizes = [rng.randint(1, top) for _ in range(m + 1)]
        if kind == "odd":
            sizes = [2 * (s // 2) + 1 for s in sizes]
        n = rng.randint(1, 6)
    bits = 4 if kind == "odd" else rng.choice([4, 8, 16, 32, 64])
    share = 0.0 if kind == "nobias" else 0.6
    out += ["%d %d %d" % (m, bits, n), " ".join(map(str, sizes)), " ".join("1" if rng.random() < share else "0" for _ in range(m))]
print("\n".join(out))
