# Args: seed n m a b tmax [mode]. n main-line and m branch-line arrival minutes, each list sorted,
# platform times a (main) and b (branch).
# Modes: random (default: minutes uniform in 1..tmax),
#        ties (minutes from a few values, so both lines often arrive in the same minute),
#        exact (many trains arrive exactly when the platform becomes free: they must not count as waiting).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, a, b, tmax = map(int, args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)

if mode == "ties":
    vals = sorted(rng.sample(range(1, tmax + 1), max(1, min(tmax, (n + m) // 4 + 1))))
    up = sorted(rng.choice(vals) for _ in range(n))
    br = sorted(rng.choice(vals) for _ in range(m))
elif mode == "exact":
    # Walk the platform in time: the next train often arrives at the minute it is free.
    up, br = [], []
    t, free = 1, 1
    while len(up) < n or len(br) < m:
        r = rng.random()
        if r < 0.5:
            t = max(t, free)
        elif r < 0.8:
            t = t + rng.randint(0, 2)
        else:
            t = t + rng.randint(0, 3 * max(a, b))
        t = min(t, tmax)
        if len(br) >= m or (len(up) < n and rng.random() < n / (n + m)):
            up.append(t)
            free = max(t, free) + a
        else:
            br.append(t)
            free = max(t, free) + b
else:
    up = sorted(rng.randint(1, tmax) for _ in range(n))
    br = sorted(rng.randint(1, tmax) for _ in range(m))
print(n, m, a, b)
print(" ".join(map(str, up)))
print(" ".join(map(str, br)))
