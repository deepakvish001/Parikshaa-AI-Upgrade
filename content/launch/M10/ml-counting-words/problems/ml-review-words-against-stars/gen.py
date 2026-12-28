import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, V, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    v = V if kind == "full" else rng.randint(1, V)
    share = {"lean": 0.85, "one": rng.choice([0, 1])}.get(kind, 0.5)
    happy = [1 if rng.random() < share else 0 for _ in range(m)]
    base = [rng.choice([0.05, 0.3, 0.6, 1.0 if kind != "full" else 0.9]) for _ in range(v)]
    push = [rng.choice([0, 0, 0.25, -0.25]) for _ in range(v)]
    top = 1 if kind == "tie" else 9
    rows = []
    for h in happy:
        rows.append("".join(str(rng.choice([1, 1, 1, 2, top])) if rng.random() < base[w] + (push[w] if h else 0) else "0" for w in range(v)))
    k = min(v, 200) if kind == "full" else rng.choice([v, rng.randint(1, v)])
    out += ["%d %d %d" % (m, v, k), " ".join(map(str, happy))] + rows
print("\n".join(out))
