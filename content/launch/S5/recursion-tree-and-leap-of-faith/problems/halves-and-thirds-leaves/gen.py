# Args: seed t lo hi [mode]. Prints one test: t starting sizes n in lo..hi.
# Modes: random (default), ones (about a third of the n are 1), smooth (n = 2^a * 3^b in lo..hi, so the
# splits are exact for a while). The sum of n is kept at most 10^8: a drawn n that would pass it is lowered.
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
CAP = 10**8

smooth = sorted({2**a * 3**b for a in range(28) for b in range(18) if lo <= 2**a * 3**b <= hi})

lines = [str(t)]
total = 0
for i in range(t):
    left = t - i - 1  # every later n is at least 1
    if mode == "ones" and rng.random() < 0.34:
        n = 1
    elif mode == "smooth" and smooth:
        n = rng.choice(smooth)
    else:
        n = rng.randint(lo, hi)
    n = min(n, CAP - total - left)
    assert 1 <= n <= 10**8
    total += n
    lines.append(str(n))
print("\n".join(lines))
