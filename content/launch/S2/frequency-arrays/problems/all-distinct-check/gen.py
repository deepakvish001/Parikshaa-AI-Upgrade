# Args: seed t nmax [mode]. Prints one test with t rounds; each round has 1..nmax values in 1..1000.
# The total of all n stays at most 10^5.
# Modes: random (default, values 1..1000), distinct (every round all different),
#        mix (half the rounds all different, half with exactly one value twice),
#        reuse (every round all different, but all rounds draw from the same values 1..nmax),
#        pairs (most rounds have values that appear exactly twice, never three times).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nmax = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
budget = 100000
lines = [str(t)]
for k in range(t):
    left = t - k - 1
    n = rng.randint(1, nmax)
    n = min(n, budget - left)
    if mode in ("distinct", "reuse"):
        n = min(n, 1000)
    if mode == "distinct":
        a = rng.sample(range(1, 1001), n)
    elif mode == "reuse":
        a = rng.sample(range(1, nmax + 1), n)
    elif mode == "mix":
        if rng.random() < 0.5 and n <= 1000:
            a = rng.sample(range(1, 1001), n)
        elif 2 <= n <= 1001:
            a = rng.sample(range(1, 1001), n - 1)
            a.insert(rng.randint(0, n - 1), rng.choice(a))
        else:
            a = [rng.randint(1, 1000) for _ in range(n)]
    elif mode == "pairs":
        if n >= 2 and rng.random() < 0.7:
            m = min(n // 2, 500)
            vals = rng.sample(range(1, 1001), m)
            a = vals + vals
            rng.shuffle(a)
            n = len(a)
        else:
            n = min(n, 1000)
            a = rng.sample(range(1, 1001), n)
    else:
        a = [rng.randint(1, 1000) for _ in range(n)]
    budget -= n
    lines.append(str(n))
    lines.append(" ".join(map(str, a)))
print("\n".join(lines))
