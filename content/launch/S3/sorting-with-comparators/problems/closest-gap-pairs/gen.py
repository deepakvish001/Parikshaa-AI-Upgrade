# Args: seed n mode. Prints one test: n different positions.
# Modes:
#   small  - positions from -25..25, so equal gaps are common (the brute checks these)
#   random - positions from -2 * 10^9..2 * 10^9
#   ap     - an even ladder -2 * 10^9, -2 * 10^9 + d, ... (d as big as fits), shuffled: every gap is
#            the smallest, so every neighbour pair is printed (the largest output)
#   dense  - n consecutive integers, shuffled: every gap is 1
#   split  - half the towers near -2 * 10^9 and half near 2 * 10^9: 1 gap of almost 4 * 10^9
#            (breaks a 32-bit gap)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
B = 2 * 10 ** 9

if mode == "ap":
    d = (2 * B) // (n - 1)
    vals = [-B + i * d for i in range(n)]
elif mode == "dense":
    start = rng.randint(-B, B - n + 1)
    vals = list(range(start, start + n))
else:
    lo, hi = (-25, 25) if mode == "small" else (-B, B)
    seen = set()
    while len(seen) < n:
        if mode == "split":
            v = rng.randint(-B, -B + 10 ** 6) if len(seen) % 2 == 0 else rng.randint(B - 10 ** 6, B)
        else:
            v = rng.randint(lo, hi)
        seen.add(v)
    vals = list(seen)
rng.shuffle(vals)
print(n)
print(" ".join(map(str, vals)))
