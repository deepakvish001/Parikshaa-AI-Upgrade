import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, S, A, n, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    s = S if full else rng.randint(1, S)
    a = A if full else rng.randint(min(2, A), A)
    m = n if full else rng.randint(1, n)
    alpha = rng.choice([0.05, 0.1]) if full else rng.choice([0.1, 0.25, 0.5, 1])
    gamma = rng.choice([0.9, 0.95, 0.99]) if full else rng.choice([0, 0.5, 0.9, 0.99])
    eps = 0.3 if full else 0.9 if kind == "try" else rng.choice([0, 0.2, 0.5, 1])
    ends = 0.1 if full else 0.5 if kind == "short" else 0.25
    stay = 0.6 if kind == "stay" else 0.1
    goes = [[-1 if rng.random() < ends else i if rng.random() < stay else rng.randrange(s) for _ in range(a)] for i in range(s)]
    points = [[rng.randint(-50, 50) if rng.random() < 0.7 else 0 for _ in range(a)] for _ in range(s)]
    out += ["%d %d %d %d" % (s, a, rng.randrange(s), m), "%s %s %s" % (alpha, gamma, eps)]
    out += [" ".join(map(str, row)) for row in goes + points]
    for _ in range(m + 1):
        v = rng.randrange(10000)
        while v % 10 == 0 or v * a % 10000 in (0, 1, 9999):
            v = rng.randrange(10000)
        out.append("%.4f %.4f" % (rng.randrange(10000) / 10000, v / 10000))
print("\n".join(out))
