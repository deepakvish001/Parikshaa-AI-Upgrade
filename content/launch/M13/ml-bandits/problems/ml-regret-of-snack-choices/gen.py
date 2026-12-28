import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, n, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind.startswith("full")
    kk = k if full else rng.randint(1, k)
    m = n if full else rng.randint(1, n)
    lo, hi = (-9000, -500) if kind.endswith("neg") else (-1000, 9000)
    means = [rng.randint(lo, hi) / 100 for _ in range(kk)]
    if kind == "tie":
        means = [rng.choice([-1.5, 2.0, 2.5]) for _ in range(kk)]
    best = max(range(kk), key=lambda a: means[a])
    picks = [rng.randrange(kk) for _ in range(m)]
    if kind == "miss" and kk > 1:
        picks = [a if a != best else (best + 1) % kk for a in picks]
    if kind == "learn":
        picks = [a if rng.random() < 5 / (i + 5) else best for i, a in enumerate(picks)]
    noise = 0 if kind == "calm" else 10
    rewards = [max(-100, min(100, means[a] + rng.uniform(-noise, noise))) for a in picks]
    out += ["%d %d" % (kk, m), " ".join("%.2f" % x for x in means), " ".join(map(str, picks)), " ".join("%.2f" % x for x in rewards)]
print("\n".join(out))
