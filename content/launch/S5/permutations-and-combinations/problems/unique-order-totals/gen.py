# Args: seed n vhi mode. Prints one test: n prices in 1..vhi and a target k.
# Modes:
#   random  prices in 1..vhi, k is the total of a random set of items
#   pool    prices from a small pool of vhi different values, so prices repeat a lot
#   cheap   most items cost 1 or 2, a few cost more: equal cheap items everywhere
#           (aimed at a search without the duplicate skip)
#   none    every price is even and k is odd: no order, the answer is 0
#   spread  n different prices from 1..vhi, k a little above the dearest price (n <= vhi)
#   digits  prices with one, two and three digits together (aimed at sorting prices or lines
#           as text)
#   copies  one price many times plus a few others, k a multiple of it: orders need several
#           equal items (aimed at skipping with i > 0)
#   bulk    many items of two cheap prices, k large: many index sets for each order
# Every test is checked: at most 5000 orders with total k, and at most 100000
# different price lists with total at most k.
import random
import sys
from collections import Counter

args = sys.stdin.readline().split()
seed, n, vhi = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def lists(a, k):
    # ways[s] = number of different price lists (multisets) with total s
    ways = [1] + [0] * k
    for v, c in Counter(a).items():
        new = [0] * (k + 1)
        for s in range(k + 1):
            if ways[s]:
                for use in range(c + 1):
                    if s + use * v > k:
                        break
                    new[s + use * v] += ways[s]
        ways = new
    return ways[k], sum(ways)


def subset_total(a):
    pick = [x for x in a if rng.random() < 0.5]
    return sum(pick) if pick else rng.choice(a)


tries = 0
while True:
    tries += 1
    if mode == "pool":
        pool = rng.sample(range(1, 101), vhi)
        a = [rng.choice(pool) for _ in range(n)]
        k = subset_total(a)
    elif mode == "cheap":
        a = [rng.choice([1, 1, 1, 2]) for _ in range(n - 3)] + [rng.randint(3, vhi) for _ in range(3)]
        k = rng.randint(n // 3, n // 2 + 2)
    elif mode == "none":
        a = [2 * rng.randint(1, vhi // 2) for _ in range(n)]
        k = 2 * rng.randint(0, (min(sum(a), 2499) - 1) // 2) + 1
    elif mode == "spread":
        a = rng.sample(range(1, vhi + 1), n)
        k = rng.randint(min(a) + max(a), 3 * max(a))
    elif mode == "digits":
        pool = [2, 3, 5, 9, 10, 11, 20, 30, 100]
        a = pool + [rng.choice(pool) for _ in range(n - len(pool))]
        k = rng.randint(100, 130)
    elif mode == "copies":
        v = rng.randint(2, min(vhi, 20))
        c = n - 5
        a = [v] * c + [rng.randint(1, 3 * v) for _ in range(5)]
        k = v * rng.randint(3, c)
    elif mode == "bulk":
        a = [3] * (n // 2) + [6] * (n - n // 2)
        k = 3 * rng.randint(n // 2, n - 3)
    else:
        a = [rng.randint(1, vhi) for _ in range(n)]
        k = subset_total(a)
    k = max(1, min(k, 2500))
    if tries > 50:
        k = max(1, k // (tries // 50 + 1))
    rng.shuffle(a)
    found, total = lists(a, k)
    if found <= 5000 and total <= 100000:
        break
print(n, k)
print(" ".join(map(str, a)))
