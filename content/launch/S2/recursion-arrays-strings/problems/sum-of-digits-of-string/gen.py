# Args: seed t lo hi maxd. Prints one test: t, then t strings of digits, one per line.
# Each string has a random length in lo..hi, and each digit is chosen at random in 0..maxd.
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi, maxd = map(int, args[:5])
rng = random.Random(seed)
lines = [str(t)]
for _ in range(t):
    length = rng.randint(lo, hi)
    lines.append("".join(str(rng.randint(0, maxd)) for _ in range(length)))
print("\n".join(lines))
