# Args: seed n lo hi [mode]. Prints one test.
# Modes: random (default), same-ends (first and last values are equal),
#        far-ends (first is lo and last is hi, so a lost value is easy to see).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
a = [rng.randint(lo, hi) for _ in range(n)]
if mode == "same-ends":
    a[n - 1] = a[0]
elif mode == "far-ends":
    a[0] = lo
    a[n - 1] = hi
print(n)
print(" ".join(map(str, a)))
