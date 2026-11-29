# Args: seed n lo hi [xmode]. Prints one test: "n x" and then n values in non-decreasing order.
# xmode: random (default: x anywhere in lo..hi), dup (x equals a value of the array),
#        small (x is smaller than every value), big (x is bigger than every value),
#        max (x equals the biggest value).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "small":
    a = sorted(rng.randint(lo + 1, hi) for _ in range(n))
    x = rng.randint(lo, a[0] - 1)
elif mode == "big":
    a = sorted(rng.randint(lo, hi - 1) for _ in range(n))
    x = rng.randint(a[-1] + 1, hi)
else:
    a = sorted(rng.randint(lo, hi) for _ in range(n))
    if mode == "dup":
        x = a[rng.randint(0, n - 1)]
    elif mode == "max":
        x = a[-1]
    else:
        x = rng.randint(lo, hi)
print(n, x)
print(" ".join(map(str, a)))
