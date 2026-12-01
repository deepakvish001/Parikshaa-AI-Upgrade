# Args: seed t nmin nmax [mode]. Prints t events; each has n in nmin..nmax roll numbers.
# Modes: random (default: roll numbers 1..10^5), small (roll numbers 1..9, so repeats are common),
#        max (every roll number is 10^5), ones (every event has exactly 1 student; nmin, nmax ignored).
# The sum of n over all events must stay at most 10^5.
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
        a = [10**5] * n
    else:
        a = [rng.randint(1, 10**5) for _ in range(n)]
    lines.append(str(n))
    lines.append(" ".join(map(str, a)))
assert total <= 100000, total
print("\n".join(lines))
