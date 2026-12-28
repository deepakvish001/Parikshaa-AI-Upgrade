import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        m, L = n, 12
        seats = [rng.randint(32, 64) for _ in range(L)]
        gaps = [rng.choice([1, 2, 3, 5, 8, 13, 40, 77]) for _ in range(L)]
    elif kind == "double":
        m, L = n, 12
        seats, gaps = [2] * L, [2 ** i for i in range(L)]
        if rng.random() < 0.5:
            rng.shuffle(gaps)
    else:
        m, L = rng.randint(1, n), rng.randint(1, 4)
        seats = [rng.randint(1, 4) for _ in range(L)]
        gaps = [rng.randint(1, 5) for _ in range(L)]
        if kind == "holes":
            m = rng.randint(max(1, n // 2), n)
            step = rng.randint(2, 3)
            gaps = [step * rng.randint(1, 3) for _ in range(L)]
        if kind == "cut":
            m = rng.randint(2, n)
            L = rng.randint(2, 4)
            seats = [rng.randint(2, 5) for _ in range(L)]
            gaps = [rng.randint(1, m) for _ in range(L)]
    out += ["%d %d" % (m, L), " ".join(map(str, seats)), " ".join(map(str, gaps))]
print("\n".join(out))
