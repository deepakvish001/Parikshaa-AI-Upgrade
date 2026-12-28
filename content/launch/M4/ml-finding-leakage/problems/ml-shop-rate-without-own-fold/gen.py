import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, shops, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a = n if kind == "full" else rng.randint(2, n)
    names = [rng.randint(1, 1000000000) for _ in range(shops if kind == "full" else rng.randint(1, shops))]
    folds = rng.sample(range(20), rng.randint(2, 5)) if kind != "full" else list(range(20))
    fold = [rng.choice(folds) for _ in range(a)]
    fold[0], fold[1] = folds[0], folds[1]
    rng.shuffle(fold)
    shop = [rng.choice(names) for _ in range(a)]
    if kind == "alone":
        shop = [names[f % len(names)] if rng.random() < 0.8 else s for f, s in zip(fold, shop)]
    p = rng.choice([0.1, 0.5, 0.9])
    back = [1 if rng.random() < p else 0 for _ in range(a)]
    m = 0 if kind == "zero" else rng.choice([0, 1, 5, 20, 100])
    out += ["%d %d" % (a, m), " ".join(map(str, shop)), " ".join(map(str, back)), " ".join(map(str, fold))]
print("\n".join(out))
