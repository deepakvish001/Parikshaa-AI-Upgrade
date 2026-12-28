import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "wide":
        k, r, v = m, 100, 1000 // t
    elif kind == "tall":
        k, r, v = m, 1000 // t, 100
    else:
        k, r, v = rng.randint(1, m), rng.randint(1, 5), rng.randint(1, 6)
    few = [rng.randrange(v) for _ in range(2)]
    recipe, word = [], []
    for _ in range(k):
        recipe.append(rng.randrange(r))
        if kind == "unknown" and rng.random() < 0.5:
            word.append(-1)
        elif kind == "same" or (kind in ("wide", "tall") and rng.random() < 0.3):
            word.append(rng.choice(few))
        else:
            word.append(rng.randint(-1, v - 1))
    out += ["%d %d %d" % (k, r, v), " ".join(map(str, recipe)), " ".join(map(str, word))]
print("\n".join(out))
