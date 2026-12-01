# Args: seed t nmin nmax [mode]. Prints t boards; each has n in nmin..nmax notices.
# Modes: random (default: numbers 1..10^9), small (numbers 1..9, so repeats are common),
#        max (every number is 10^9), ones (every board has exactly 1 notice; nmin, nmax ignored).
# The sum of n over all boards must stay at most 5 * 10^4.
import random
import sys

args = sys.stdin.readline().split()
seed, t, nmin, nmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

lines = [str(t)]
total = 0
for _ in range(t):
    n = 1 if mode == "ones" else rng.randint(nmin, nmax)
    total += n
    if mode == "small":
        a = [rng.randint(1, 9) for _ in range(n)]
    elif mode == "max":
        a = [10**9] * n
    else:
        a = [rng.randint(1, 10**9) for _ in range(n)]
    lines.append(str(n))
    lines.append(" ".join(map(str, a)))
assert total <= 50000, total
print("\n".join(lines))
