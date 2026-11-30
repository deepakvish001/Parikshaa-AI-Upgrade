# Args: seed n lo hi [mode]. Prints one test: n (even) ratings in lo..hi.
# Modes:
#   random  (default) uniform ratings.
#   same    every rating is lo: every split ties, the count is C(n, n/2) / 2.
#   twins   ratings come in equal pairs, so difference 0 is reachable, often in many ways.
#   heavy   one rating is hi, the others are in lo..lo+9: the heavy player decides the split.
#   few     ratings drawn from 3 values in lo..hi: many ties.
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
assert 2 <= n <= 20 and n % 2 == 0 and 1 <= lo <= hi <= 10**6

if mode == "same":
    r = [lo] * n
elif mode == "twins":
    r = []
    for _ in range(n // 2):
        v = rng.randint(lo, hi)
        r += [v, v]
    rng.shuffle(r)
elif mode == "heavy":
    r = [rng.randint(lo, min(hi, lo + 9)) for _ in range(n - 1)] + [hi]
    rng.shuffle(r)
elif mode == "few":
    pool = [rng.randint(lo, hi) for _ in range(3)]
    r = [rng.choice(pool) for _ in range(n)]
else:
    r = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, r)))
