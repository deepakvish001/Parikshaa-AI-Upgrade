import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "few")
    n1 = n if full else rng.randint(1, n)
    k = n if full else rng.randint(1, n)
    people = {"full": 40000, "few": 50}.get(kind, rng.choice([2, 5, 12]))
    names = [rng.randint(1, 1000000000) for _ in range(people)]
    old = names[:max(1, len(names) // 2)]
    built = [rng.choice(old) for _ in range(k)]
    if kind == "all":
        ids = [rng.choice(built) for _ in range(n1)]
    elif kind == "none":
        ids = [rng.choice(names[len(old):]) for _ in range(n1)]
    elif kind == "heavy":
        ids = [built[0] if rng.random() < 0.7 else rng.choice(names) for _ in range(n1)]
    else:
        ids = [rng.choice(names) for _ in range(n1)]
    known = set(built)
    g = rng.choice([2, 4, 10])
    truth = [rng.randrange(g) for _ in range(n1)]
    guess = [a if rng.random() < (0.95 if i in known else 0.5) else rng.randrange(g) for a, i in zip(truth, ids)]
    out += ["%d %d" % (k, n1)] + [" ".join(map(str, r)) for r in (built, ids, truth, guess)]
print("\n".join(out))
