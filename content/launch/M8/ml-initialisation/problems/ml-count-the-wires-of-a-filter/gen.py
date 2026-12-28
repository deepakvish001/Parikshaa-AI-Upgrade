import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, top, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    k = rng.choice(["conv", "transposed"])
    rule = rng.choice(["xavier", "he-in", "he-out"])
    sizes = [rng.randint(1, 4 if top < 50 else 11) for _ in range(rng.randint(0, 3))]
    a, b, g = rng.randint(1, top), rng.randint(1, top), 1
    if kind != "plain" and rng.random() < 0.8:
        g = rng.choice([x for x in range(1, a + 1) if a % x == 0])
    if kind == "depth":
        g, b = a, rng.randint(1, 3)
    out.append(" ".join([k, rule, str(g), str(a), str(b)] + [str(s) for s in sizes]))
print("\n".join(out))
