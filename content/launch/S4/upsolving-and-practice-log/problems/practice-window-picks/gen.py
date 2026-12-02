# Args: seed n r k mode. Prints one test: "n r k", then n lines "id rating solved".
# Ids are distinct, from 1..10^6, in random order. Ratings are in 800..3500.
# Modes:
#   random  - ratings uniform in 800..3500, about 30% solved
#   band    - ratings near the band, in r + 50..r + 250 (clipped to 800..3500), about 30% solved
#   ties    - ratings are multiples of 100 in r + 100..r + 200, so many problems share a rating
#   edges   - ratings are exactly r + 99, r + 100, r + 200 or r + 201, about 30% solved
#   solved  - like band, but every problem inside the band is solved (the answer is none)
#   empty   - no rating inside the band at all (the answer is none)
import random
import sys

args = sys.stdin.readline().split()
seed, n, r, k = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
lo, hi = r + 100, r + 200


def clip(x):
    return min(3500, max(800, x))


ids = rng.sample(range(1, 1000001), n)
rows = []
for i in range(n):
    if mode == "band" or mode == "solved":
        rating = clip(rng.randint(r + 50, r + 250))
    elif mode == "ties":
        rating = clip(rng.choice([lo, (lo + hi) // 2 // 100 * 100, hi]))
    elif mode == "edges":
        rating = clip(rng.choice([r + 99, r + 100, r + 200, r + 201]))
    elif mode == "empty":
        rating = rng.choice([x for x in (rng.randint(800, max(800, lo - 1)), rng.randint(min(3500, hi + 1), 3500))
                             if not lo <= x <= hi] or [800 if lo > 800 else 3500])
    else:
        rating = rng.randint(800, 3500)
    solved = 1 if rng.random() < 0.3 else 0
    if mode == "solved" and lo <= rating <= hi:
        solved = 1
    rows.append((ids[i], rating, solved))
print(n, r, k)
print("\n".join(f"{a} {b} {c}" for a, b, c in rows))
