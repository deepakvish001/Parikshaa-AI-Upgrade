import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

a, b, c, q, kind = A[1], A[2], A[3], A[4], A[5]
m = max(a, b, 1) + 2
pool = ["f%d" % i for i in range(m)]
A_names = rng.sample(pool, a)
B_names = rng.sample(pool, b)
if kind == "both":
    base = rng.sample(pool, max(a, b))
    A_names, B_names = base[:a], base[:b]
nicks = ["n%d" % i for i in range(c)]
print(a, b, c, q)
for x in A_names:
    print(x, 0 if (kind == "zero" and rng.random() < 0.7) or rng.random() < 0.15 else rng.randint(1, 1000 if kind == "big" else 9))
for x in B_names:
    r = rng.random()
    v = "-" if r < (0.6 if kind in ("zero", "none") else 0.15) else 0 if r < 0.75 and kind == "zero" else rng.randint(0, 100000 if kind == "big" else 30)
    print(x, v)
for x in nicks:
    print(x, rng.choice(pool))
for _ in range(q):
    print(rng.choice(nicks) if nicks and rng.random() < 0.4 else rng.choice(pool + ["zz"]))
