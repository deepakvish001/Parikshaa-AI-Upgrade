# Args: seed t n maxs xmode mode. Prints t tests with n players each (the sum of n is t * n).
# Size note: the statement allows the sum of n up to 2 * 10^5 and skills up to 10^9, but
# 2 * 10^5 skills of 11 bytes would pass the 900 KB test cap. So the tests with a sum of n of
# 2 * 10^5 use maxs <= 999 (at most 4 bytes per skill), and the tests with skills near 10^9
# keep the sum of n at most 6 * 10^4.
# xmode picks x for every test:
#   small - x is about maxs: many squads of 1 or 2 players
#   mid   - x is between maxs / 2 and 2 * maxs: squads of 1 to a few players
#   big   - x is about maxs * n / 4: very few, very large squads (products far above 2^31
#           when maxs is near 10^9)
#   exact - x is a value size * skill that some prefix of the sorted list reaches exactly
#   over   - x is size * skill + 1 for a prefix of the sorted list: 1 more than exact, so size is
#            x // skill rounded up, not down
#   number - any other value is used as x itself
# Modes for the skills:
#   random - skills uniform in 1..maxs
#   equal  - all skills equal to maxs (squads of exactly ceil(x / maxs) players)
#   twolevel - a few strong players and many weak ones
#   heavy  - skills in maxs // 2 .. maxs (large products)
import random
import sys

args = sys.stdin.readline().split()
seed, t, n, maxs = (int(v) for v in args[:4])
xmode = args[4] if len(args) > 4 else "mid"
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)


def skills():
    if mode == "equal":
        return [maxs] * n
    if mode == "twolevel":
        strong = max(1, n // 10)
        s = [rng.randint(maxs // 2 + 1, maxs) for _ in range(strong)]
        s += [rng.randint(1, max(1, maxs // 20)) for _ in range(n - strong)]
        rng.shuffle(s)
        return s
    if mode == "heavy":
        return [rng.randint(max(1, maxs // 2), maxs) for _ in range(n)]
    return [rng.randint(1, maxs) for _ in range(n)]


print(t)
for _ in range(t):
    s = skills()
    if xmode == "small":
        x = rng.randint(1, maxs)
    elif xmode == "mid":
        x = rng.randint(max(1, maxs // 2), 2 * maxs)
    elif xmode == "big":
        x = rng.randint(max(1, maxs * n // 8), max(1, maxs * n // 4))
    elif xmode == "exact":
        d = sorted(s, reverse=True)
        k = rng.randint(1, n)
        x = k * d[k - 1]
    elif xmode == "over":
        d = sorted(s, reverse=True)
        k = rng.randint(1, min(n, 50))
        x = k * d[k - 1] + 1
    else:
        x = int(xmode)
    x = max(1, min(x, 10**15))
    print(n, x)
    print(" ".join(map(str, s)))
