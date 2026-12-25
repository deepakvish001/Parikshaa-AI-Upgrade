# Args: seed n lo hi [mode]. Prints one test: n (even) ratings in lo..hi.
# Modes:
#   random  (default) uniform ratings.
#   same    every rating is lo: every split ties, the count is C(n, n/2) / 2.
#   twins   ratings come in equal pairs, so difference 0 is reachable, often in many ways.
#   heavy   one rating is hi, the others are in lo..lo+9: the heavy player decides the split.
#   few     ratings drawn from 3 values in lo..hi: many ties.
#   hidden  two teams of equal strength are planted (difference 0): a greedy that gives the next
#           strongest student to the weaker team misses it (needs hi - lo >= 100 * n).
#   parity  every rating is lo + an even step and the total is split unevenly by one step: the best
#           difference is at least 2, so stopping at 0 or 1, or trusting the total's half, fails.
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
elif mode == "hidden":
    half = n // 2
    while True:
        x = [rng.randint(lo, hi) for _ in range(half)]
        y = [rng.randint(lo, hi) for _ in range(half - 1)]
        last = sum(x) - sum(y)
        if lo <= last <= hi:
            break
    r = x + y + [last]
    rng.shuffle(r)
elif mode == "parity":
    base = lo + lo % 2
    r = [base + 2 * rng.randint(0, (hi - base) // 2) for _ in range(n)]
    if sum(r) % 4 == 0:
        i = next(i for i in range(n) if r[i] + 2 <= hi)
        r[i] += 2
elif mode == "few":
    pool = [rng.randint(lo, hi) for _ in range(3)]
    r = [rng.choice(pool) for _ in range(n)]
else:
    r = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, r)))
