import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    pool = rng.sample(range(1000), rng.randint(1, k)) if kind != "full" else rng.sample(range(1000), k)
    extra = rng.sample(range(1000), 2)
    if kind == "tie":
        truth = [pool[i % len(pool)] for i in range(m)]
        rng.shuffle(truth)
    elif kind == "rare":
        truth = [pool[0] if rng.random() < 0.95 else rng.choice(pool) for _ in range(m)]
    else:
        truth = [rng.choice(pool) for _ in range(m)]
    good = rng.choice([0.3, 0.6, 0.9])
    guess = []
    for v in truth:
        if rng.random() < good:
            guess.append(v)
        elif kind == "extra":
            guess.append(rng.choice(extra))
        else:
            guess.append(rng.choice(pool))
    out += [str(m), " ".join(map(str, truth)), " ".join(map(str, guess))]
print("\n".join(out))
