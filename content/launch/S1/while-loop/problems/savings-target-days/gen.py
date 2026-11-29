# Args: seed smax dmax kmax [mode]. Prints "s d t" with 0 <= s <= smax, 1 <= d <= dmax and an answer of
# about k days (0 <= k <= kmax). Always 0 <= t <= 10^15 and t - s <= 10^6 * d.
# Modes: any (default; t somewhere inside day k), exact (t = s + k * d, hit exactly), done (t <= s, answer 0).
import random
import sys

args = sys.stdin.readline().split()
seed, smax, dmax, kmax = (int(x) for x in args[:4])
mode = args[4] if len(args) > 4 else "any"
rng = random.Random(seed)
s = rng.randint(0, smax)
d = rng.randint(1, dmax)
if mode == "done":
    t = rng.randint(0, s)
else:
    k = rng.randint(1, max(1, kmax))
    t = s + k * d
    if mode != "exact":
        t -= rng.randint(0, d - 1)
t = min(t, 10 ** 15)
print(s, d, t)
