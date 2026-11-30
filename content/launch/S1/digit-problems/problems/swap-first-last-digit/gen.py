# Args: seed [digits] [zp]. Prints one whole number n with 1 <= n <= 2 * 10^9 and exactly `digits` digits
# (a 10-digit number is drawn again until it is <= 2 * 10^9). Each digit after the first is 0 with chance zp percent (default 10).
import random
import sys

LO, HI = 1, 2000000000
args = sys.stdin.readline().split()
seed = int(args[0])
rng = random.Random(seed)
d = int(args[1]) if len(args) > 1 else rng.randint(1, len(str(HI)) - 1)
zp = int(args[2]) if len(args) > 2 else 10
n = HI
for _ in range(1000):
    if d == 1:
        x = rng.randint(0, 9)
    else:
        s = str(rng.randint(1, 9))
        for _ in range(d - 1):
            s += "0" if rng.randint(1, 100) <= zp else str(rng.randint(1, 9))
        x = int(s)
    if LO <= x <= HI:
        n = x
        break
print(n)
