import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = k if kind in ("full", "holes") else rng.randint(1, k)
    if kind == "small":
        new = [rng.randint(0, 3) for _ in range(m)]
        old = [rng.randint(0, 5) for _ in range(m)]
    elif kind == "same":
        new = [rng.randint(1, 9) for _ in range(m)]
        old = [x * 13 for x in new]
    elif kind == "big":
        new = [rng.randint(0, 10 ** 9) for _ in range(m)]
        old = [rng.randint(1, 10 ** 9) for _ in range(m)]
    else:
        new = [int(10 ** rng.uniform(0, 5)) for _ in range(m)]
        old = [int(10 ** rng.uniform(0, 5)) for _ in range(m)]
        for i in range(m):
            r = rng.random()
            if r < 0.15:
                new[i] = 0
            elif r < 0.25:
                new[i] = old[i] = 0
    at = rng.randrange(m)
    if sum(new) == 0:
        new[at] = 1
    if sum(old) == 0:
        old[at] = 1
    out += [str(m), " ".join(map(str, new)), " ".join(map(str, old))]
print("\n".join(out))
