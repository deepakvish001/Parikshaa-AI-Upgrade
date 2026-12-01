# Args: seed t mode. Prints one test: t, then for each test case a line with n and a line
# with the n numbers.
# Modes:
#   small   - n from 1 to 6, numbers odd * 2^e with odd from 1, 3, 5, 7 and e from 0 to 5
#             (the brute checks it)
#   same    - 1 odd part for the whole test case, random powers of 2 (answer >= 0)
#   near    - like same, but 1 number gets a different odd part (answer -1)
#   divides - odd parts o and 3o: every number divides the largest, still -1
#   wide    - odd part 1 and powers from 2^0 to 2^29: the largest answers
#   onebig  - every number is 1 except 1 number 2^29 (the largest total)
#   mix     - each test case is same, near, divides or wide
#   one     - every test case has n = 1
# The sum of n is at most 5 * 10^4 and every number is at most 10^9.
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)
BUDGET = 50000
LIM = 10 ** 9


def odd_upto(hi):
    x = rng.randint(1, max(1, hi))
    return x if x % 2 else max(1, x - 1)


def powers(o, n):
    top = 0
    while o << (top + 1) <= LIM:
        top += 1
    lo = rng.randint(0, top)
    hi = rng.randint(lo, top)
    return [o << rng.randint(lo, hi) for _ in range(n)]


def case(kind, n):
    if kind == "same":
        o = odd_upto(rng.choice([1, 9, 1000, 10 ** 6, LIM]))
        return powers(o, n)
    if kind == "near":
        o = odd_upto(rng.choice([9, 1000, 10 ** 6]))
        a = powers(o, n)
        if n == 1:
            return a
        i = rng.randrange(n)
        a[i] = (o + 2) << rng.randint(0, 3)
        return a
    if kind == "divides":
        # the largest number is 9o * 2^e and every other number divides it
        o = odd_upto(1000)
        top = 0
        while 9 * o << (top + 1) <= LIM:
            top += 1
        e = rng.randint(0, top)
        a = [rng.choice([o, 3 * o]) << rng.randint(0, e) for _ in range(n)]
        a[rng.randrange(n)] = 9 * o << e
        return a
    if kind == "wide":
        return [1 << rng.randint(0, 29) for _ in range(n)]
    if kind == "onebig":
        a = [1] * n
        a[rng.randrange(n)] = 1 << 29
        return a
    return [rng.randint(1, LIM) for _ in range(n)]


rows = []
if mode == "small":
    for _ in range(t):
        n = rng.randint(1, 6)
        odds = rng.choice([[1], [3], [5, 5, 5, 7], [1, 3], [3, 5, 7, 1]])
        rows.append([rng.choice(odds) << rng.randint(0, 5) for _ in range(n)])
else:
    each = max(1, BUDGET // t)
    for _ in range(t):
        if mode == "one":
            rows.append([rng.randint(1, LIM)])
            continue
        n = rng.randint(1, each) if mode == "mix" else each
        kind = rng.choice(["same", "near", "divides", "wide"]) if mode == "mix" else mode
        if kind == "divides" and n < 2:
            kind = "same"
        rows.append(case(kind, n))
lines = [str(t)]
for a in rows:
    lines.append(str(len(a)))
    lines.append(" ".join(map(str, a)))
print("\n".join(lines))
