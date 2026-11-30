# Args: seed tlo thi mode. Prints T (tlo..thi) on line 1, then T lines with one number each.
# mode 0: numbers in -1000..1000. mode 1: numbers in -10^18..10^18.
# mode 2: only negative numbers in -10^18..-1. mode 3: numbers in -99999..99999 (short lines for a big T).
import random
import sys

args = sys.stdin.readline().split()
seed, tlo, thi, mode = (int(x) for x in args[:4])
rng = random.Random(seed)
t = rng.randint(tlo, thi)
top = 10 ** 18
lines = [str(t)]
for _ in range(t):
    if mode == 0:
        x = rng.randint(-1000, 1000)
    elif mode == 1:
        x = rng.randint(-top, top)
    elif mode == 2:
        x = rng.randint(-top, -1)
    else:
        x = rng.randint(-99999, 99999)
    lines.append(str(x))
print("\n".join(lines))
