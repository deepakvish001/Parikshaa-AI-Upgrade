# Args: seed dlo dhi hlo hhi. Prints "d h" with d in dlo..dhi (a day, 1..7) and h in hlo..hhi (0 or 1).
import random
import sys

args = sys.stdin.readline().split()
seed, dlo, dhi, hlo, hhi = (int(x) for x in args[:5])
rng = random.Random(seed)
d = rng.randint(dlo, dhi)
h = rng.randint(hlo, hhi)
print(d, h)
