# Args: seed n kinds maxid mode. Prints one test: "n", then the fruit types t[1..n].
# Size note: the statement allows n up to 2 * 10^5 and type ids up to 10^9, but 2 * 10^5 ids of
# 11 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use maxid <= 99 (at most
# 3 bytes per id), and the tests with ids up to 10^9 use n up to 6 * 10^4.
# The types come from a pool of `kinds` different ids chosen from 1..maxid.
# Modes:
#   random  - every tree takes a random id from the pool
#   runs    - runs of 1..30 trees with the same id from the pool
#   two     - only 2 ids in the whole row (the answer is n)
#   alt3    - 3 ids repeating a b c a b c ... (the answer is 2)
#   longtwo - random ids from the pool, with a block of about n / 2 trees in the middle that uses
#             only 2 ids
import random
import sys

args = sys.stdin.readline().split()
seed, n, kinds, maxid = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
pool = rng.sample(range(1, maxid + 1), max(1, min(kinds, maxid)))

if mode == "runs":
    t = []
    while len(t) < n:
        t.extend([rng.choice(pool)] * rng.randint(1, 30))
    t = t[:n]
elif mode == "two":
    a, b = (pool + pool)[:2] if len(pool) >= 2 else (pool[0], pool[0])
    t = [rng.choice((a, b)) for _ in range(n)]
elif mode == "alt3":
    t = [pool[i % len(pool)] for i in range(n)]
elif mode == "longtwo":
    t = [rng.choice(pool) for _ in range(n)]
    a, b = pool[0], pool[1 % len(pool)]
    lo = n // 4
    for i in range(lo, lo + n // 2):
        t[i] = rng.choice((a, b))
else:
    t = [rng.choice(pool) for _ in range(n)]
print(n)
print(" ".join(map(str, t)))
