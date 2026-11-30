# Args: seed n q mode. Prints one test: n sorted prices in 1..10^9 and q queries in 1..10^9.
# Modes:
#   random - prices anywhere in 1..10^9 (few repeats); half the queries hit a price
#   dup    - prices from about 40 different values in 1..1000, long blocks of repeats
#   tiny   - prices in 1..5, queries in 1..6 (huge blocks; 6 is always a miss)
#   same   - every price is 1 equal value in 2..999; queries are that value or its neighbours
#   big    - prices near 10^9; queries near 10^9
#   miss   - queries fall between the prices or outside them (most answers are 0)
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
M = 10**9


def clip(v):
    return max(1, min(M, v))


if mode == "random":
    a = [rng.randint(1, M) for _ in range(n)]
elif mode == "dup":
    pool = sorted(rng.sample(range(1, 1001), 40))
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "tiny":
    a = [rng.randint(1, 5) for _ in range(n)]
elif mode == "same":
    a = [rng.randint(2, 999)] * n
elif mode == "big":
    a = [rng.randint(M - 50, M) for _ in range(n)]
else:
    a = [rng.randint(1, M // 2) * 2 for _ in range(n)]
a.sort()
qs = []
for _ in range(q):
    r = rng.random()
    if mode == "miss":
        qs.append(rng.choice(a) + 1 if r < 0.8 else rng.choice((1, M - 1)))
    elif mode == "tiny":
        qs.append(rng.randint(1, 6))
    elif mode == "big":
        qs.append(rng.choice(a) if r < 0.5 else rng.randint(M - 55, M))
    elif r < 0.5:
        qs.append(rng.choice(a))
    elif mode == "random":
        qs.append(rng.randint(1, M))
    else:
        qs.append(clip(rng.choice(a) + rng.choice((-1, 1))))
print(n, q)
print(" ".join(map(str, a)))
print(" ".join(map(str, qs)))
