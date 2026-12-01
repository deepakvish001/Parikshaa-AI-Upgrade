# Args: seed n mode. Prints one test: n ticket numbers, each 1..10^18.
# Modes:
#   random   - distinct big numbers with 1 planted repeat at random places
#   small    - numbers 1..max(2, n // 2), so repeats come early and often
#   distinct - all n numbers different: the answer is NONE (the slow double loop does all n^2 / 2 checks)
#   lowdistinct - like distinct, but the numbers are 1..10^6, so 10^5 of them fit in under 1 MiB
#   late     - all different except the last number, which copies the first one
#   lowlate  - like late, with numbers 1..10^6
#   collide  - numbers base + k * 2^32: equal in their low 32 bits, so an int keeps only the base
#   freqtrap - 2 different numbers repeat first; then another number fills most of the list
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
M = 10**18


def distinct(count, lo=1, hi=M):
    seen = set()
    out = []
    while len(out) < count:
        v = rng.randint(lo, hi)
        if v not in seen:
            seen.add(v)
            out.append(v)
    return out


if mode == "small":
    a = [rng.randint(1, max(2, n // 2)) for _ in range(n)]
elif mode == "distinct":
    a = distinct(n)
elif mode == "lowdistinct":
    a = distinct(n, 1, 10**6)
elif mode == "late":
    a = distinct(n - 1) + [0]
    a[-1] = a[0]
elif mode == "lowlate":
    a = distinct(n - 1, 1, 10**6) + [0]
    a[-1] = a[0]
elif mode == "collide":
    base = rng.randint(1, 1000)
    ks = rng.sample(range(1, 200_000_000), n)
    a = [base + k * 2**32 for k in ks]
    if n >= 4:
        a[-1] = a[-3]
elif mode == "freqtrap":
    a = distinct(n)
    x, y, z = a[0], a[1], a[2]
    if n >= 6:
        a[3] = y
        for i in range(4, n):
            if i % 2 == 0:
                a[i] = z
else:
    a = distinct(n)
    if n >= 2:
        i, j = sorted(rng.sample(range(n), 2))
        a[j] = a[i]
print(n)
print(" ".join(map(str, a)))
