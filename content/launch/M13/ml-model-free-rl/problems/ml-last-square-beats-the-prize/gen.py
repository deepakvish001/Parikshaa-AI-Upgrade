import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, S, A, n, passes, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    s = S if full else rng.randint(1, S)
    a = A if full else rng.randint(1, A)
    m = n if full else rng.randint(1, n)
    p = passes if full else rng.randint(1, passes)
    alpha = rng.choice([0.05, 0.1]) if full else rng.choice([0.1, 0.25, 0.5, 1])
    gamma = rng.choice([0.95, 0.99]) if full else rng.choice([0, 0.5, 0.9, 0.99])
    out.append("%d %d %d %d %s %s" % (s, a, m, p, alpha, gamma))
    here = rng.randrange(s)
    for i in range(m):
        x = rng.random()
        flag = 1 if x < (0.4 if kind == "home" else 0.1) else 2 if x < (0.7 if kind == "bell" else 0.45 if kind == "home" else 0.15) else 0
        z = rng.randrange(s)
        if kind == "last" and rng.random() < 0.5:
            z = s - 1
        if kind == "loss":
            r = -rng.randint(1, 60)
        else:
            r = rng.randint(20, 100) if flag == 1 else rng.choice([0, 0, 1, 6, -20])
        out.append("%d %d %d %d %d" % (here, rng.randrange(a), r, z, flag))
        here = z if flag != 2 else rng.randrange(s)
print("\n".join(out))
