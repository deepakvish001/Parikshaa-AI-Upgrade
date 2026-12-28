import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    if kind == "wide" or kind == "full":
        truth = [rng.randint(0, 200000) for _ in range(m)]
        guess = [rng.randint(0, 200000) if rng.random() < 0.3 else min(200000, max(0, y + rng.randint(-3000, 3000))) for y in truth]
    elif kind == "same":
        y = rng.randint(0, 5000)
        truth = [y] * m
        guess = [y if rng.random() < 0.5 else max(0, y + rng.randint(-3, 3)) for _ in truth]
        if rng.random() < 0.4:
            guess = truth[:]
    elif kind == "poor":
        truth = [rng.randint(100, 120) for _ in range(m)]
        guess = [rng.randint(60, 160) for _ in range(m)]
    else:
        truth = [rng.randint(1000, 3000) for _ in range(m)]
        guess = [y + rng.randint(-200, 200) for y in truth]
    out += [str(m), " ".join(map(str, truth)), " ".join(map(str, guess))]
print("\n".join(out))
