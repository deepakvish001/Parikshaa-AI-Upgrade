import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind = A[0], A[1], A[2]
out = [str(t)]
for _ in range(t):
    if kind == "big":
        layers, window = rng.randint(50, 200), rng.randint(1, 1000000)
        groups, size = rng.choice([1, 2, 4, 8, 16, 32, 64, 128]), rng.randint(16, 256)
        heads, latent = 128, rng.choice([0, 0, rng.randint(1, 65536)])
        batch, tokens, limit = rng.randint(1, 1024), rng.randint(0, 1000000), rng.randint(0, 10 ** 15)
        full = rng.choice([0, layers, rng.randint(0, layers)])
    else:
        layers, window = rng.randint(1, 6), rng.randint(1, 30)
        groups, size = rng.randint(1, 3), rng.randint(1, 5)
        heads, latent = groups * rng.randint(1, 4), rng.choice([0, 0, rng.randint(1, 9)])
        batch, tokens, limit = rng.randint(1, 3), rng.randint(0, 60), rng.randint(0, 6000)
        full = rng.choice([0, layers, rng.randint(0, layers)])
        if kind == "slow":
            layers, size, groups, latent, batch = rng.randint(1, 3), 1, 1, rng.randint(0, 1), 1
            full, limit = rng.randint(1, layers), 10 ** 15 - rng.randint(0, 9)
    bits = 4 if kind == "odd" else rng.choice([4, 8, 16, 32])
    if kind == "odd":
        latent, batch = rng.choice([1, 3, 5, 7]), rng.choice([1, 3])
    if kind == "edge":
        numbers = latent if latent else 2 * groups * size
        n = rng.choice([window, window, max(0, window - 1), window + 1])
        places = full * n + (layers - full) * min(n, window)
        limit = max(0, (batch * numbers * bits * places + 7) // 8 - rng.randint(0, 1))
    out += ["%d %d %d %d %d %d %d %d" % (layers, full, window, heads, size, groups, latent, bits), "%d %d %d" % (batch, tokens, limit)]
print("\n".join(out))
