# Args: seed t nlo nhi alo ahi bmode. Prints t, then t lines "n a b".
# bmode 0: b random in 1..10^9. 1: b < 3a (packs are cheaper). 2: b > 3a (singles are cheaper).
# bmode 3: b = 3a when it fits (a tie). 4: a mix of the modes above.
import random
import sys

args = sys.stdin.readline().split()
seed, t, nlo, nhi, alo, ahi, bmode = (int(x) for x in args[:7])
rng = random.Random(seed)
TOP = 10 ** 9
print(t)
for _ in range(t):
    n = rng.randint(nlo, nhi)
    a = rng.randint(alo, ahi)
    m = bmode if bmode != 4 else rng.randint(0, 3)
    if m == 1:
        b = rng.randint(1, min(TOP, 3 * a - 1))
    elif m == 2 and 3 * a < TOP:
        b = rng.randint(3 * a + 1, min(TOP, 3 * a + rng.choice([1, 10, 1000, TOP])))
    elif m == 3 and 3 * a <= TOP:
        b = 3 * a
    else:
        b = rng.randint(1, TOP)
    print(n, a, b)
