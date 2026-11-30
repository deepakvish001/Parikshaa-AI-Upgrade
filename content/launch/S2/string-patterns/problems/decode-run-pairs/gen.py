# Args: seed t lo hi [mode] [kmode]. Prints one test: t lines, each a code of lo..hi pairs and a query k.
# All codes together stay under 800000 characters.
# Modes (the numbers): random (default: 1..10^9 with any number of digits), small (1..9),
#        big (10^8..10^9, so totals pass 2^31 after 3 pairs), mixed (half small, half big).
# kmode: any (default: k anywhere from 1 to the total), end (k is the last letter of some pair),
#        start (k is the first letter of some pair), last (k is the very last letter), first (k = 1),
#        high (k is past 2^31 when the total allows it).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
kmode = args[5] if len(args) > 5 else "any"
rng = random.Random(seed)
LETTERS = "abcdefghijklmnopqrstuvwxyz"


def number():
    if mode == "small":
        return rng.randint(1, 9)
    if mode == "big":
        return rng.randint(10 ** 8, 10 ** 9)
    if mode == "mixed":
        return rng.randint(1, 9) if rng.random() < 0.5 else rng.randint(10 ** 8, 10 ** 9)
    d = rng.randint(1, 10)
    return min(10 ** 9, rng.randint(10 ** (d - 1), 10 ** d - 1))


print(t)
for _ in range(t):
    p = rng.randint(lo, hi)
    nums = [number() for _ in range(p)]
    code = "".join(rng.choice(LETTERS) + str(x) for x in nums)
    total = sum(nums)
    prefix, run = [], 0
    for x in nums:
        prefix.append(run)
        run += x
    if kmode == "end":
        r = rng.randrange(p)
        k = prefix[r] + nums[r]
    elif kmode == "start":
        r = rng.randrange(p)
        k = prefix[r] + 1
    elif kmode == "last":
        k = total
    elif kmode == "first":
        k = 1
    elif kmode == "high" and total > 2 ** 31:
        k = rng.randint(2 ** 31 + 1, total)
    else:
        k = rng.randint(1, total)
    print(code, k)
