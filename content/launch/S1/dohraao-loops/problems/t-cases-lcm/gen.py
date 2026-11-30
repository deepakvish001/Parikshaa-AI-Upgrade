# Args: seed tlo thi lo hi share. Prints T (tlo..thi), then T lines "a b".
# share = 0: a and b are random in lo..hi. share = 1: a = g * p and b = g * q with a random g,
# so the pair has a big common divisor (the values stay in 1..hi).
import random
import sys

args = sys.stdin.readline().split()
seed, tlo, thi, lo, hi, share = (int(x) for x in args[:6])
rng = random.Random(seed)
t = rng.randint(tlo, thi)
lines = [str(t)]
for _ in range(t):
    if share:
        g = rng.randint(1, max(1, hi // 1000))
        top = max(1, hi // g)
        a = g * rng.randint(1, top)
        b = g * rng.randint(1, top)
    else:
        a = rng.randint(lo, hi)
        b = rng.randint(lo, hi)
    lines.append(f"{a} {b}")
print("\n".join(lines))
