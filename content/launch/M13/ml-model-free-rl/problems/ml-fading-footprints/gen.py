import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, S, n, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
full = kind in ("long", "slow", "loop", "whole", "ring")
for _ in range(t):
    s_, m = (S, n) if full else (rng.randint(1, S), rng.randint(1, n))
    alpha = rng.choice([0.02, 0.05, 0.1])
    gamma = rng.choice([0, 0.5, 0.9, 1])
    lam = rng.choice([0, 0.3, 0.7, 0.9, 1])
    leave = rng.choice([0.1, 0.3])
    if kind == "short":
        alpha, leave = rng.choice([0.2, 0.5]), 0.5
        gamma, lam = rng.choice([0.5, 0.8]), rng.choice([0.5, 0.8])
    if kind == "long":
        alpha, gamma, lam, leave = 0.1, 0.99, 0.9, 0
    if kind in ("slow", "ring"):
        alpha, gamma, lam, leave = 0.1, 0.999, 0.995, 0
    if kind == "loop":
        alpha, gamma, lam, leave = 0.01, 0.95, 0.9, 0.0005
    if kind == "whole":
        alpha, gamma, lam, leave = 0.05, 1, 1, 0
    if kind == "line":
        alpha, gamma, lam, leave = 0.3, 0.98, 0.98, 0
    out += ["%d %d" % (s_, m), "%g %g %g" % (alpha, gamma, lam)]
    if kind in ("ring", "loop"):
        s_ = 90  # a park with many spots, of which the children use 90
    order = list(range(s_))
    rng.shuffle(order)
    i = rng.randrange(s_)
    for q in range(m):
        if kind in ("long", "slow", "whole", "line", "ring"):
            j = (i + 1) % s_ if rng.random() < 0.97 or kind == "line" else max(0, i - rng.randint(0, 3))
        else:
            j = rng.randrange(s_)
        end = rng.random() < leave or (kind == "line" and i == s_ - 1)
        out.append("%d %d %d" % (order[i], rng.randint(-10, 10), -1 if end else order[j]))
        i = rng.randrange(s_) if end else j
print("\n".join(out))
