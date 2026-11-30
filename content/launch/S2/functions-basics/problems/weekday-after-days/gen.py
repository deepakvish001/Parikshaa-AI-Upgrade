# Args: seed t kmax [mode]. Prints one test: t lines "d k" with d in 0..6 and k in 0..kmax.
# Modes: random (default), big (k close to kmax), wrap (d + k % 7 is 7 or more, so the week wraps),
#        weeks (k is a whole number of weeks, or one day off), small (k in 0..20).
import random
import sys

args = sys.stdin.readline().split()
seed, t, kmax = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
lines = [str(t)]
for _ in range(t):
    d = rng.randint(0, 6)
    if mode == "big":
        k = rng.randint(max(0, kmax - 10 ** 6), kmax)
    elif mode == "wrap":
        d = rng.randint(1, 6)
        r = rng.randint(7 - d, 6)
        k = (rng.randint(0, kmax) // 7) * 7 + r
        if k > kmax:
            k -= 7
        if k < 0:
            k = r
    elif mode == "weeks":
        k = (rng.randint(0, kmax) // 7) * 7 + rng.choice([-1, 0, 0, 1])
        k = min(max(k, 0), kmax)
    elif mode == "small":
        k = rng.randint(0, min(20, kmax))
    else:
        k = rng.randint(0, kmax)
    lines.append(f"{d} {k}")
print("\n".join(lines))
