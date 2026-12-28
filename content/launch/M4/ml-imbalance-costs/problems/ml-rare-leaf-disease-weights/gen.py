import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    k = 50 if kind == "full" else rng.randint(1, 7)
    names = list(range(k))
    if kind == "gaps":
        names = rng.sample(names, rng.randint(1, k))
    if kind in ("rare", "full"):
        pull = [1.0 / (1 + i) ** 2 for i in range(len(names))]
        rng.shuffle(pull)
    else:
        pull = [1] * len(names)
    truth = rng.choices(names, pull, k=m)
    slip = rng.choice([0.0, 0.1, 0.5, 1.0]) if kind != "full" else 0.3
    guess = [rng.randrange(k) if rng.random() < slip else x for x in truth]
    if kind == "lazy":
        top = max(set(truth), key=truth.count)
        guess = [top] * m
    out += ["%d %d" % (m, k), " ".join(map(str, truth)), " ".join(map(str, guess))]
print("\n".join(out))
