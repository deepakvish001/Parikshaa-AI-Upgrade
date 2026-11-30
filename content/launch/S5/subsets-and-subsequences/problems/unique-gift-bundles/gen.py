# Args: seed n vhi mode. Prints one test: n prices in 1..vhi and a target k.
# Modes:
#   random  prices in 1..vhi, k is the total of a random set of items (so the answer is not empty)
#   pool    prices from a small pool of vhi different values, so prices repeat a lot
#   none    every price is even and k is odd: no bundle, the answer is 0
#   dense   n different prices, as close together as possible, k near half the total:
#           the most bundles (n = 18 with prices 1..18 and k = 85 gives 4441)
#   twins   prices come in pairs and triples of equal values and k needs two equal
#           prices: aimed at the "i > 0" skip and at a missing skip
#   shuffle like pool, but the prices are written in a shuffled order and k is reached by
#           several sets of items: aimed at a missing sort
# Every test is checked to have at most 5000 bundles.
import random
import sys
from collections import Counter

args = sys.stdin.readline().split()
seed, n, vhi = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def bundles(a, k):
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
    return ways[k]


def subset_total(a):
    pick = [x for x in a if rng.random() < 0.5]
    return sum(pick) if pick else rng.choice(a)


while True:
    if mode == "pool" or mode == "shuffle":
        pool = rng.sample(range(1, 51), vhi)
        a = [rng.choice(pool) for _ in range(n)]
        k = subset_total(a)
    elif mode == "none":
        a = [2 * rng.randint(1, max(1, vhi // 2)) for _ in range(n)]
        k = 2 * rng.randint(0, (min(sum(a), 899) - 1) // 2) + 1
    elif mode == "dense":
        lo = rng.randint(1, max(1, vhi - n + 1))
        a = list(range(lo, lo + n))
        k = sum(a) // 2 + rng.randint(-1, 1)
    elif mode == "twins":
        a = []
        while len(a) < n:
            v = rng.randint(1, vhi)
            a += [v] * min(n - len(a), rng.choice([2, 2, 3]))
        v = rng.choice(a)
        rest = [x for x in a if rng.random() < 0.3]
        k = 2 * v + sum(rest[:2])
    else:
        a = [rng.randint(1, vhi) for _ in range(n)]
        k = subset_total(a)
    k = max(1, min(k, 900))
    if mode != "shuffle":
        rng.shuffle(a)
    else:
        a.sort(reverse=rng.random() < 0.5)
        rng.shuffle(a)
    if bundles(a, k) <= 5000:
        break
print(n, k)
print(" ".join(map(str, a)))
