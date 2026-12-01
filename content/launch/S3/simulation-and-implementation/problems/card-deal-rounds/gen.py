# Args: seed n mode. Prints one input: "n p", then n cards (0 = joker, 1..13 = normal cards).
# Modes:
#   small   - n up to 12, p up to 5, many jokers (the brute checks these)
#   jokers  - about half the cards are jokers
#   nojoker - no jokers at all, n not a multiple of p
#   two     - p = 2: a joker gives the next card to the same player
#   one     - p = 1: everything goes to player 1
#   bigp    - p larger than n: some players get nothing
#   random  - random p and about 1 joker in 14 cards
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)

if mode == "small":
    n = rng.randint(1, 12)
    p = rng.randint(1, 5)
    jp = 0.35
elif mode == "jokers":
    p = rng.randint(3, 1000)
    jp = 0.5
elif mode == "nojoker":
    p = rng.randint(3, 1000)
    while n % p == 0:
        p += 1
    jp = 0.0
elif mode == "two":
    p, jp = 2, 0.3
elif mode == "one":
    p, jp = 1, 0.3
elif mode == "bigp":
    p = min(200000, n + rng.randint(1, 1000))
    jp = 0.2
else:
    p = rng.randint(2, 5000)
    jp = 1 / 14
cards = [0 if rng.random() < jp else rng.randint(1, 13) for _ in range(n)]
print(n, p)
print(" ".join(map(str, cards)))
