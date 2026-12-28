import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, c, E, L, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(c)]
for _ in range(c):
    big = kind in ("full", "long", "tiny")
    e = E if big else rng.randint(1, E)
    S, K = (20, 20) if kind == "full" else (rng.randint(1, 4), rng.randint(2, 4))
    policy = []
    for _ in range(S):
        raw = [0 if kind == "zero" and rng.random() < 0.5 else rng.randint(1, 100) for _ in range(K)]
        raw[rng.randrange(K)] += 1
        if kind == "tiny":
            raw[0], raw[1] = 300, rng.randint(1, 9)
        row = [1000 * x // sum(raw) for x in raw]
        row[row.index(max(row))] += 1000 - sum(row)
        policy.append(row)
    lens = [rng.randint(1, L) for _ in range(e)]
    if kind == "long":
        lens = [L] * e
    if kind == "tiny":
        lens = [rng.randint(L * 9 // 10, L) for _ in range(e)]
    n = sum(lens)
    state = [rng.randrange(S) for _ in range(n)]
    action, logged = [], []
    for s in state:
        a = rng.randrange(K)
        if kind == "tiny":
            a = policy[s].index(min(policy[s]))
        action.append(a)
        if kind == "full":
            logged.append("%.4f" % min(1.0, max(0.01, policy[s][a] / 1000 * rng.uniform(0.7, 1.4))))
        elif kind == "tiny":
            logged.append("%.4f" % rng.uniform(0.9, 1))
        else:
            logged.append("%.4f" % rng.uniform(0.02 if kind == "long" else 0.1, 1))
    reward = [rng.randint(-100, 100) if kind != "small" else rng.randint(-3, 9) for _ in range(n)]
    gamma = rng.choice(["1", "0.99", "0.9", "0.5"]) if not big else "0.99"
    clip = rng.choice(["1", "2", "5.5", "1000"]) if not big else "20"
    out.append("%d %d %d %s %s" % (e, S, K, gamma, clip))
    out += [" ".join("%.3f" % (x / 1000) for x in row) for row in policy]
    out += [" ".join(map(str, r)) for r in (lens, state, action, logged, reward)]
print("\n".join(out))
