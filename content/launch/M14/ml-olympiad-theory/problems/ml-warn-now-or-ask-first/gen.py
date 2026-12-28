import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, S0, m0, kind = A[0], A[1], A[2], A[3], A[4]


def percents(n, sharp, home):
    w = [rng.random() + (sharp if i == home else 0) for i in range(n)]
    if kind == "zeros":
        w = [q if rng.random() < 0.5 or i == home else 0 for i, q in enumerate(w)]
        w[home] += 0.1
    total = sum(w)
    p = [int(100 * q / total) for q in w]
    p[home] += 100 - sum(p)
    return p


out = [str(t)]
for _ in range(t):
    S = S0 if kind == "full" else rng.randint(2, S0)
    acts = 8 if kind == "full" else rng.randint(2, 4)
    m = m0 if kind == "full" else rng.randint(1, m0)
    big = rng.choice([20, 1000, 1000000])
    out += ["%d %d %d" % (S, acts, m), " ".join(map(str, percents(S, rng.choice([0, 2]), rng.randrange(S))))]
    cost = [[rng.randint(0, big) for _ in range(S)] for _ in range(acts)]
    for s in range(S):
        cost[s % acts][s] = rng.randint(0, big // 10)
    cost[rng.randrange(acts)] = [rng.randint(big // 4, big // 2)] * S
    out += [" ".join(map(str, r)) for r in cost]
    for q in range(m):
        O = 3 if kind == "full" else rng.randint(1 if rng.random() < 0.1 else 2, 3)
        out.append("%d %d" % (rng.randint(0, max(1, big // rng.choice([12, 30, 100]))), O))
        turn = rng.randint(0, 5)
        out += [" ".join(map(str, percents(O, rng.choice([1, 3, 8]), (s * (1 + turn % 2) + s // 2 * (turn % 3) + turn) % O))) for s in range(S)]
print("\n".join(out))
