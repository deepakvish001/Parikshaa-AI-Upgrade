# Args: seed n lo hi [mode]. Prints one test.
# Modes: random (default),
#        near (every value is b or b + 1 with both present, so the average is never whole
#              and the days with b sit just below it; needs n >= 2 and lo < hi),
#        equal (every value is hi), spike (one day is hi, every other day is lo).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "near":
    b = rng.randint(lo, hi - 1)
    a = [b + rng.randint(0, 1) for _ in range(n)]
    a[rng.randrange(n)] = b
    k = rng.randrange(n)
    while a[k] == b and a.count(b) == n:
        a[k] = b + 1
elif mode == "equal":
    a = [hi] * n
elif mode == "spike":
    a = [lo] * n
    a[rng.randrange(n)] = hi
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
