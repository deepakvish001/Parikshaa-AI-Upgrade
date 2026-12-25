# Args: seed t n k maxp [mode]. Prints one test file with t test cases.
# Each case has n days (n = 0 means a random n in 2..20); k = 0 means a random k in 1..n-1,
# k < 0 means k = n - 1 (no spoiling limit), any other k is clipped to n - 1.
# Modes: random (default), falling (falling prices, strictly when maxp >= n: every trade is a loss),
#        rising, equal (one price), valley (a very cheap day early, then prices far above it:
#        the cheap day is outside most windows), saw (prices go down and up in small teeth).
# Mode second: the best buy is the second cheapest day, just after the cheapest one has spoiled (needs k <= n - 2).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, k0, maxp = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)


def prices(n):
    if mode == "second":
        mid = maxp // 2
        p = [rng.randint(mid, mid + 20) for _ in range(n)]
        s = rng.randint(0, n - k - 2)
        p[s], p[s + 1], p[s + k + 1] = 1, 2, maxp
        return p
    elif mode == "falling":
        if maxp >= n:
            return sorted(rng.sample(range(1, maxp + 1), n), reverse=True)
        return sorted((rng.randint(1, maxp) for _ in range(n)), reverse=True)
    if mode == "rising":
        return sorted(rng.randint(1, maxp) for _ in range(n))
    if mode == "equal":
        v = rng.randint(1, maxp)
        return [v] * n
    if mode == "valley":
        p = [rng.randint(maxp // 2, maxp) for _ in range(n)]
        p[rng.randint(0, max(0, n // 4))] = 1
        return p
    if mode == "saw":
        p, v = [], maxp // 2
        for _ in range(n):
            v += rng.randint(-3, 2) if rng.random() < 0.5 else rng.randint(-2, 3)
            v = min(maxp, max(1, v))
            p.append(v)
        return p
    return [rng.randint(1, maxp) for _ in range(n)]


lines = [str(t)]
for _ in range(t):
    n = n0 if n0 > 0 else rng.randint(2, 20)
    if k0 == 0:
        k = rng.randint(1, n - 1)
    elif k0 < 0:
        k = n - 1
    else:
        k = min(k0, n - 1)
    lines.append(f"{n} {k}")
    lines.append(" ".join(map(str, prices(n))))
print("\n".join(lines))
