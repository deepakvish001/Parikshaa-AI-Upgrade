import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    p, q, r = rng.random(), rng.random(), rng.random()
    if kind == "rare":
        p, q, r = 0.02, 0.9, 0.05
    if kind == "dry":
        q = r = 0.0
    cloud = [1 if rng.random() < p else 0 for _ in range(m)]
    rain = [1 if rng.random() < (q if c else r) else 0 for c in cloud]
    if kind == "clear":
        cloud = [0] * m
    if kind == "ends":
        cloud = [rng.choice([0, 1])] * m if rng.random() < 0.5 else cloud
        rain = [rng.choice([0, 1])] * m if rng.random() < 0.5 else rain
    out += [str(m), " ".join(map(str, cloud)), " ".join(map(str, rain))]
print("\n".join(out))
