import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a = n if kind == "full" else rng.randint(1, n)
    b = m if kind == "full" else rng.randint(1, m)
    d = 4 if kind == "full" else rng.randint(1, 4)
    if kind == "alone":
        b = 1
    tops = [rng.choice([3, 20, 400, 10000]) for _ in range(d)]
    if kind == "small":
        tops = [rng.randint(1, 4) for _ in range(d)]
    fixed = [kind == "flat" and rng.random() < 0.5 for _ in range(d)]
    base = [rng.randint(0, x) for x in tops]
    out.append("%d %d %d" % (a, d, b))
    for _ in range(a):
        out.append(" ".join(str(base[j] if fixed[j] else rng.randint(0, tops[j])) for j in range(d)) + " %d" % rng.randint(0, 99))
    for _ in range(b):
        out.append(" ".join(str(rng.randint(0, tops[j])) for j in range(d)))
print("\n".join(out))
