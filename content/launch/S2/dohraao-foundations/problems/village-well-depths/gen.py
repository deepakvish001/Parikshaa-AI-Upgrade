# Args: seed t n vmax [mode]. Prints one test: t surveys, each with n depths in 0..vmax.
# The target d is usually the sum of two random depths of the survey, so pairs exist.
# Modes: random (default), half (d is even and many depths are d / 2), same (one depth for
#        every well, d = twice it), nomatch (d is too big for any pair), edge (depths near
#        10^6 and d near 2*10^6, partners past 10^6 must be skipped), vary (sizes 1..n).
# The caller keeps t * n within the limit on the sum of n (2*10^5).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n, vmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
lines = [str(t)]
for _ in range(t):
    size = rng.randint(1, n) if mode == "vary" else n
    if mode == "same":
        v = rng.randint(0, vmax)
        depths = [v] * size
        d = 2 * v
    elif mode == "half":
        h = rng.randint(0, vmax)
        depths = [h if rng.random() < 0.5 else rng.randint(0, vmax) for _ in range(size)]
        d = 2 * h
    elif mode == "edge":
        depths = [rng.randint(max(0, 1000000 - vmax), 1000000) for _ in range(size)]
        d = rng.choice([2000000, 1999999, depths[0] + depths[-1]])
    else:
        depths = [rng.randint(0, vmax) for _ in range(size)]
        d = depths[rng.randrange(size)] + depths[rng.randrange(size)]
    if mode == "nomatch":
        d = min(2000000, 2 * vmax + 1)
    lines.append(f"{size} {d}")
    lines.append(" ".join(map(str, depths)))
print("\n".join(lines))
