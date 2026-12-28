import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    top = {"tie": 2, "mix": 40, "neg": 40, "ban": 40, "full": 4000}[kind]
    scores = [rng.randint(-top, -1 if kind == "neg" else top) / 4 for _ in range(m)]
    c = n if kind == "full" else rng.randint(0, 2 * m)
    few = [rng.randrange(m) for _ in range(max(1, m // 3))]
    pairs = [(rng.choice(few) if rng.random() < 0.7 else rng.randrange(m), rng.randint(-top, 1 if kind == "neg" else top) / 4) for _ in range(c)]
    if kind == "ban":
        banned = [w for w in range(m) if rng.random() < 0.8]
        if rng.random() < 0.3:
            banned = list(range(m))
        rng.shuffle(banned)
        pairs += [(w, 1000.0) for w in banned[:2]]
    elif kind == "neg":
        banned = [rng.randrange(m)]
    else:
        banned = [rng.randrange(m) for _ in range(rng.randint(0, m // 2))]
    out.append(str(m))
    out.append(" ".join("%.2f" % x for x in scores))
    out.append(" ".join([str(len(pairs))] + ["%d %.2f" % p for p in pairs]))
    out.append(" ".join(map(str, [len(banned)] + banned)))
print("\n".join(out))
