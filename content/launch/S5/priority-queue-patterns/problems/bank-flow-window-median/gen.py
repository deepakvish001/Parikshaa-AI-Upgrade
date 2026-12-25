# Args: seed t n k maxv [mode]. Prints one test file with t branches.
# n = 0 picks a random n in 1..10 per branch; k = 0 picks a random k in 1..n; k = -1 picks an even k
# (when n >= 2); k = -2 sets k = n.
# Readings are in -maxv..maxv.
# Modes: random (default),
#        dup (flows from 3 values only: many equal flows, ties broken by day),
#        wide (flows are +-maxv with small noise: differences near 2 * 10^9 break a subtracting comparator),
#        up (flows mostly rising), down (mostly falling): every new flow lands on one side,
#        zigzag (big and small flows alternate: the halves swap a lot),
#        waves (an exact triangle wave: every value comes back again and again, expired entries pile up
#        deep in lazy heaps),
#        mid (mostly one repeated flow with a few extremes: the value that leaves usually equals the median,
#        so deleting by value or choosing its side wrongly shows up).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, k0, maxv = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)


def reading(i, n):
    if mode == "waves":
        phase = i % 1000
        return (min(phase, 1000 - phase) - 250) * (maxv // 500)
    if mode == "mid":
        r = rng.random()
        return 7 if r < 0.7 else (maxv if r < 0.85 else -maxv)
    if mode == "dup":
        return rng.choice(vals)
    if mode == "wide":
        return rng.choice((-1, 1)) * (maxv - rng.randint(0, 5))
    if mode == "up":
        return -maxv + (2 * maxv) * i // max(1, n) + rng.randint(-2, 2)
    if mode == "down":
        return maxv - (2 * maxv) * i // max(1, n) + rng.randint(-2, 2)
    if mode == "zigzag":
        return (maxv - rng.randint(0, maxv // 10)) * (1 if i % 2 == 0 else -1)
    return rng.randint(-maxv, maxv)


lines = [str(t)]
for _ in range(t):
    n = n0 if n0 > 0 else rng.randint(1, 10)
    if k0 > 0:
        k = min(k0, n)
    elif k0 == -1:
        k = 2 * rng.randint(1, n // 2) if n >= 2 else 1
    elif k0 == -2:
        k = n
    else:
        k = rng.randint(1, n)
    vals = [rng.randint(-maxv, maxv) for _ in range(3)]
    a = [max(-maxv, min(maxv, reading(i, n))) for i in range(n)]
    lines.append(f"{n} {k}")
    lines.append(" ".join(map(str, a)))
print("\n".join(lines))
