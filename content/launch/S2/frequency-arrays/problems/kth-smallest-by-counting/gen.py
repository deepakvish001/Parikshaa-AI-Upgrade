# Args: seed n q lo hi [mode]. Prints one test.
# Modes: random (default), same (every weight equal), dup (weights from a small pool, so they repeat a lot),
#        distinct (n different weights), edgek (weights repeat; the queries hit 1, n and both sides of every
#        place where one weight ends and the next begins).
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
if mode == "same":
    a = [rng.randint(lo, hi)] * n
elif mode == "dup" or mode == "edgek":
    pool = [rng.randint(lo, hi) for _ in range(max(1, min(n // 5, 40)))]
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "distinct":
    a = rng.sample(range(lo, hi + 1), n)
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
if mode == "edgek":
    s = sorted(a)
    cuts = [1, n]
    for i in range(1, n):
        if s[i] != s[i - 1]:
            cuts += [i, i + 1]
    rng.shuffle(cuts)
    ks = cuts[:q]
    while len(ks) < q:
        ks.append(rng.randint(1, n))
else:
    ks = [rng.randint(1, n) for _ in range(q)]
print(n, q)
print(" ".join(map(str, a)))
print(" ".join(map(str, ks)))
