# Args: seed n mode. Prints one test: n visitor ids, each 1..10^9.
# Modes:
#   random      - ids 1..10^9 (almost all different)
#   small       - ids 1..max(1, n // 3), so most ids come many times, in a mixed order
#   lowdistinct - n different ids from 1..10^6 (the answer is n; a list lookup does n^2 / 2 steps)
#   same        - one id n times
#   alternate   - 2 ids taking turns: a b a b ... (every neighbour differs, the answer is 2)
#   half        - every id comes exactly 2 times, shuffled (no id comes only once)
#   big         - ids near 10^9
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
M = 10**9
if mode == "small":
    a = [rng.randint(1, max(1, n // 3)) for _ in range(n)]
elif mode == "lowdistinct":
    a = rng.sample(range(1, 10**6 + 1), n)
elif mode == "same":
    a = [rng.randint(1, M)] * n
elif mode == "alternate":
    x, y = rng.sample(range(1, M + 1), 2)
    a = [x if i % 2 == 0 else y for i in range(n)]
elif mode == "half":
    ids = rng.sample(range(1, 10**6 + 1), max(1, n // 2))
    a = (ids * 2)[:n]
    rng.shuffle(a)
elif mode == "big":
    a = [rng.randint(M - 50, M) for _ in range(n)]
else:
    a = [rng.randint(1, M) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
