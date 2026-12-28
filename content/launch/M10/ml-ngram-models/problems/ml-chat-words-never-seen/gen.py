import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, W0, N0, M0, q0, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    W = W0 if full else rng.randint(1, W0)
    N = N0 if full else rng.randint(1, N0)
    M = M0 if full else rng.randint(1, M0)
    q = q0 if full else rng.randint(1, q0)
    names = list(range(W))
    rng.shuffle(names)

    def word(power):
        return names[min(W - 1, int(W * rng.random() ** power))]

    if kind == "same":
        times = rng.randint(1, 4)
        train = [w for w in range(W) for _ in range(times)][:max(1, N0)]
        N = len(train)
        cuts = [rng.choice([times, times + 1, max(1, times - 1)]) for _ in range(q)]
    else:
        power = 1 if kind == "flat" else 4
        train = [word(power) for _ in range(N)]
        top = max(1, N // max(1, W // 3))
        cuts = [rng.randint(1, min(200000, top + 2)) if rng.random() < 0.8 else rng.choice([1, 2, 3, N, N + 1]) for _ in range(q)]
    test = [word(1 if kind in ("flat", "new") else 3) for _ in range(M)]
    out.append("%d %d %d %d" % (W, N, M, q))
    for row in (train, test, cuts):
        out.append(" ".join(map(str, row)))
print("\n".join(out))
