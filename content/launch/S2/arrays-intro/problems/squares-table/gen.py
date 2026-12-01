# Args: seed n q [mode]. Prints one test: "n q" and then q block numbers k, 1 <= k <= n.
# Modes: random (default), big (every k is at least 46341, whose square no longer fits in a 32-bit int,
#        when n allows it), edges (every k is 1, n or a number next to them).
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if mode == "big" and n >= 46341:
    ks = [rng.randint(46341, n) for _ in range(q)]
elif mode == "edges":
    pool = sorted(set(x for x in [1, 2, n - 1, n] if 1 <= x <= n))
    ks = [rng.choice(pool) for _ in range(q)]
else:
    ks = [rng.randint(1, n) for _ in range(q)]
print(n, q)
print(" ".join(map(str, ks)))
