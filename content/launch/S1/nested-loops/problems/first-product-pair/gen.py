# Args: seed nlo nhi mode. Prints n (nlo <= n <= nhi) and t (1 <= t <= 10^8).
# mode 0: t is any number up to 10^8; mode 1: t = x * y with x, y <= n (so a pair exists);
# mode 2: t is any number up to n * n.
import random
import sys

args = sys.stdin.readline().split()
seed, nlo, nhi, mode = (int(x) for x in args[:4])
rng = random.Random(seed)
n = rng.randint(nlo, nhi)
if mode == 0:
    t = rng.randint(1, 10 ** 8)
elif mode == 1:
    t = rng.randint(1, n) * rng.randint(1, n)
else:
    t = rng.randint(1, n * n)
print(n, t)
