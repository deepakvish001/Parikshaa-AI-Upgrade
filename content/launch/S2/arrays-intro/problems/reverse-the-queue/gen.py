# Args: seed n lo hi [mode]. Prints one test.
# Modes: random (default), same (every token equal), sorted (tokens grow from front to back),
#        bigfront (the first person holds a token bigger than everyone else's).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "same":
    v = rng.randint(lo, hi)
    a = [v] * n
elif mode == "sorted":
    a = sorted(rng.randint(lo, hi) for _ in range(n))
elif mode == "bigfront":
    a = [rng.randint(lo, hi - 1) for _ in range(n)]
    a[0] = hi
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
