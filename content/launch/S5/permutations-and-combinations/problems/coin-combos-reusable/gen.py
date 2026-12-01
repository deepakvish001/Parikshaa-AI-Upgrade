# Args: seed m k cmin cmax [mode]. Prints one test: m distinct coin values in cmin..cmax, shuffled,
# and the bill k. Modes: random (default), with1 (coin 1 is one of them), bigfirst (the largest coin is
# listed first), none (all coins even and k odd: no combination). The coins are drawn again until the
# number of combinations is at most 6000 (the limit of the statement).
import random
import sys

args = sys.stdin.readline().split()
seed, m, k, cmin, cmax = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
if mode == "none" and k % 2 == 0:
    k -= 1


def count(coins):
    ways = [1] + [0] * k
    for c in coins:
        for s in range(c, k + 1):
            ways[s] += ways[s - c]
    return ways[k]


pool = list(range(cmin, cmax + 1))
if mode == "none":
    pool = [v for v in pool if v % 2 == 0]
for _ in range(10000):
    coins = rng.sample(pool, m)
    if mode == "with1" and 1 not in coins:
        coins[0] = 1
    if count(coins) <= 6000:
        break
else:
    raise SystemExit("no coin set under the limit")
rng.shuffle(coins)
if mode == "bigfirst":
    big = max(coins)
    coins.remove(big)
    coins.insert(0, big)
assert 1 <= m <= 10 and 1 <= k <= 60 and len(set(coins)) == m and count(coins) <= 6000
print(m, k)
print(" ".join(map(str, coins)))
