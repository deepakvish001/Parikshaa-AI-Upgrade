# Args: seed t lo hi spread. Prints one test: t, then t values of n in lo..hi, one per line.
# spread 0: n uniform in lo..hi. spread 1: first a random bit length, so short and long numbers both appear.
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi, spread = map(int, args[:5])
rng = random.Random(seed)
lines = [str(t)]
for _ in range(t):
    if spread:
        bits = rng.randint(1, hi.bit_length())
        n = rng.randint(0, (1 << bits) - 1)
        n = min(max(n, lo), hi)
    else:
        n = rng.randint(lo, hi)
    lines.append(str(n))
print("\n".join(lines))
