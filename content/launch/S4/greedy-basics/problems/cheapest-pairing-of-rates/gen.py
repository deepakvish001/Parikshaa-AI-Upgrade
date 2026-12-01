# Args: seed n maxv mode. Prints one test: n, then the n rates a, then the n route lengths b.
# Size note: the statement allows n up to 10^5 and values up to 10^6. 2 * 10^5 values of up to
# 8 bytes would pass the 900 KB test cap, so the tests with n = 10^5 use maxv up to 999 (at
# most 4 bytes a value), and the tests with values up to 10^6 use n up to 5 * 10^4.
# Modes:
#   random - every value uniform in 1..maxv
#   big    - every value in maxv/2..maxv (large products and a large total)
#   equal  - only 3 different values in each list (many ties)
#   sorted - both lists given in increasing order (a solution that forgets to sort b down fails)
#   rev    - a given in decreasing order, b in increasing order
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

if mode == "big":
    lo = max(1, maxv // 2)
    a = [rng.randint(lo, maxv) for _ in range(n)]
    b = [rng.randint(lo, maxv) for _ in range(n)]
elif mode == "equal":
    pa = [rng.randint(1, maxv) for _ in range(3)]
    pb = [rng.randint(1, maxv) for _ in range(3)]
    a = [rng.choice(pa) for _ in range(n)]
    b = [rng.choice(pb) for _ in range(n)]
else:
    a = [rng.randint(1, maxv) for _ in range(n)]
    b = [rng.randint(1, maxv) for _ in range(n)]
    if mode == "sorted":
        a.sort()
        b.sort()
    elif mode == "rev":
        a.sort(reverse=True)
        b.sort()
print(n)
print(" ".join(map(str, a)))
print(" ".join(map(str, b)))
