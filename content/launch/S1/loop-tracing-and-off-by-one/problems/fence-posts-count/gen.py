# Args: seed [mode]. Prints "L g" with 1 <= L <= 10^6, 1 <= g <= 10^6 and g dividing L.
# Modes: any (default, L in 1..10^6), small (L in 1..60), large (L in 900000..10^6),
# max (L = 10^6), one (g = 1, so every metre has a post).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "any"
rng = random.Random(seed)
if mode == "small":
    L = rng.randint(1, 60)
elif mode == "large":
    L = rng.randint(900000, 1000000)
elif mode in ("max", "one"):
    L = 1000000
else:
    L = rng.randint(1, 1000000)
divisors = []
d = 1
while d * d <= L:
    if L % d == 0:
        divisors.append(d)
        divisors.append(L // d)
    d += 1
divisors = sorted(set(divisors))
if mode == "one":
    g = 1
elif mode in ("large", "max"):
    small = [x for x in divisors if x <= 50]   # small gaps: many posts, a long loop
    g = rng.choice(small)
else:
    g = rng.choice(divisors)
print(L, g)
