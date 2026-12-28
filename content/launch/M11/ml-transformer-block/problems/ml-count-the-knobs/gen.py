import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind = A[0], A[1], A[2]
out = [str(t)]
for i in range(t):
    if kind == "small":
        heads = rng.randint(1, 4)
        d = heads * rng.randint(1, 5)
        row = [rng.randint(1, 30), rng.randint(1, 12), d, rng.randint(1, 5), heads, rng.choice([4 * d, rng.randint(1, 40)])]
    elif kind == "real":
        heads = rng.choice([4, 8, 12, 16, 32])
        d = heads * 64
        row = [rng.randint(30000, 260000), rng.choice([1024, 2048, 8192]), d, rng.randint(2, 48), heads, rng.choice([4 * d, 8 * d // 3 // 64 * 64])]
    else:
        heads = rng.choice([64, 128, 256])
        d = 65536 // heads * heads
        row = [rng.randint(1900000, 2000000), rng.randint(1900000, 2000000), d, rng.randint(180, 200), heads, rng.randint(390000, 400000)]
    out.append(" ".join(map(str, row + [i % 2, i // 2 % 2])))
print("\n".join(out))
