# Args: seed m q cmode C gmode G. Prints one test: "m q", the m charges, then q lines with 1 guard count each.
# Size note: the stated limits are m <= 10^5 charges up to 10^9 and q <= 2 * 10^4. 10^5 charges of 10 digits do not
# fit in 1 test under 900 KB, so the test with m = 10^5 uses charges up to 10^5 (6 digits), and the tests with charges
# near 10^9 use m <= 6 * 10^4.
# cmode (the charges):
#   rand   - uniform in 1..C
#   equal  - every charge is C
#   skew   - 1 battery of charge C, the rest small (1..max(1, C // 1000))
#   few    - about 5% of the batteries near C, the rest small: the long batteries are capped by T
#   steps  - charges from a few levels (C, C // 2, C // 10, 1)
#   tiny   - uniform in 1..3
# gmode (the guard counts):
#   rand   - uniform in 1..G
#   one    - g = 1 every night (the answer is the total charge)
#   near   - g close to m (m - 3 .. m + 2, at least 1): the edge between 0 and a positive answer
#   over   - g > m: the answer is 0
#   mix    - a mix of 1, m, m + 1 and random values in 1..G
#   whale  - 50 batteries of charge C, the rest tiny: with g around 50 the big ones are capped by T
import random
import sys

args = sys.stdin.readline().split()
seed, m, q = int(args[0]), int(args[1]), int(args[2])
cmode = args[3] if len(args) > 3 else "rand"
C = int(args[4]) if len(args) > 4 else 10**9
gmode = args[5] if len(args) > 5 else "rand"
G = int(args[6]) if len(args) > 6 else 100000
rng = random.Random(seed)
G = max(1, min(G, 100000))


def charge():
    if cmode == "rand":
        return rng.randint(1, C)
    if cmode == "equal":
        return C
    if cmode == "skew":
        return rng.randint(1, max(1, C // 1000))
    if cmode == "few":
        if rng.random() < 0.05:
            return rng.randint(max(1, C - C // 10), C)
        return rng.randint(1, max(1, C // 100))
    if cmode == "steps":
        return rng.choice([C, max(1, C // 2), max(1, C // 10), 1])
    if cmode == "whale":
        return rng.randint(1, max(1, min(100, C)))
    if cmode == "tiny":
        return rng.randint(1, 3)
    raise SystemExit("unknown cmode " + cmode)


c = [charge() for _ in range(m)]
if cmode == "skew":
    c[rng.randrange(m)] = C
if cmode == "whale":
    for i in rng.sample(range(m), min(50, m)):
        c[i] = C


def guards():
    if gmode == "rand":
        return rng.randint(1, G)
    if gmode == "one":
        return 1
    if gmode == "near":
        return max(1, min(100000, m + rng.randint(-3, 2)))
    if gmode == "over":
        return rng.randint(min(m + 1, 100000), 100000) if m < 100000 else 100000
    if gmode == "mix":
        return rng.choice([1, max(1, min(m, 100000)), min(m + 1, 100000), rng.randint(1, G)])
    raise SystemExit("unknown gmode " + gmode)


g = [guards() for _ in range(q)]
sys.stdout.write(f"{m} {q}\n" + " ".join(map(str, c)) + "\n" + "\n".join(map(str, g)) + "\n")
