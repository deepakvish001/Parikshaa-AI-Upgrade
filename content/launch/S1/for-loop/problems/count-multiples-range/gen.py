# Args: seed lo hi klo khi [mode]. Prints "a b k" with lo <= a <= b <= hi and klo <= k <= khi.
# Modes: range (default), full (a = lo, b = hi), kdivb (b is a multiple of k, when one fits),
# kdiva (a is a multiple of k, when one fits).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi, klo, khi = (int(x) for x in args[:5])
mode = args[5] if len(args) > 5 else "range"
rng = random.Random(seed)
k = rng.randint(klo, khi)
if mode == "full":
    a, b = lo, hi
else:
    a, b = sorted((rng.randint(lo, hi), rng.randint(lo, hi)))
if mode == "kdivb" and b // k * k >= a:
    b = b // k * k
if mode == "kdiva" and (a + k - 1) // k * k <= b:
    a = (a + k - 1) // k * k
print(a, b, k)
