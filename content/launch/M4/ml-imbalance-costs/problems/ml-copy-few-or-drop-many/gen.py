import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    k = 3 if kind == "full" else rng.randint(1, 5)
    names = rng.sample(range(1001), k)
    if kind == "level":
        each = max(1, m // k)
        label = names * each
        rng.shuffle(label)
    else:
        pull = [1.0 / (1 + i) ** 2 for i in range(k)]
        label = rng.choices(names, pull, k=m)
    m = len(label)
    top = 3 if kind == "tie" else 9999
    key = [rng.randint(0, top) for _ in range(m)]
    sizes = [label.count(c) for c in set(label)]
    w = max(sizes) * len(sizes) - m
    draw = [rng.choice([0, 9999, 5000, 4999, 3333, 3334]) if kind == "ends" else rng.randint(0, 9999) for _ in range(w)]
    out += [str(m)] + [" ".join(map(str, r)) for r in (label, key, [w] + draw)]
print("\n".join(out))
