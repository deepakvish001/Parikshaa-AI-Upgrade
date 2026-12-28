import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "small") else rng.randint(1, n)
    top = 100000 if kind in ("full", "wide") else (3 if kind == "same" else 99)
    shirts = [rng.randint(1, top) for _ in range(m)]
    luck = []
    for i in range(m - 1, 0, -1):
        k = rng.randrange(4096)
        if kind == "border" or (kind == "small" and rng.random() < 0.5):
            j = rng.randint(0, i)
            if j * 4096 % (i + 1) == 0:
                k = j * 4096 // (i + 1)
        if kind == "stay" and rng.random() < 0.6:
            k = 4095
        luck.append(str(k / 4096))
    out += [str(m), " ".join(map(str, shirts))]
    if luck:
        out.append(" ".join(luck))
print("\n".join(out))
