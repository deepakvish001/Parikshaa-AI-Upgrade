# Args: seed tlo thi nlo nhi [mode]. Prints one test: "T n" with n <= T.
# Modes: random (default), exact (T is a multiple of n), one (T % n == 1),
#        almost (T % n == n - 1).
import random
import sys

args = sys.stdin.readline().split()
seed, tlo, thi, nlo, nhi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
n = rng.randint(nlo, nhi)
if mode == "random":
    T = rng.randint(max(tlo, n), thi)
else:
    k = rng.randint(max(1, -(-tlo // n)), max(1, (thi - n) // n))
    T = k * n + {"exact": 0, "one": 1, "almost": n - 1}[mode]
    if mode == "one" and n == 1:
        T = k
print(T, n)
