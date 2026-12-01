# Args: seed t nlo nhi vmode kmode. Prints one test: t, then for each ledger a line "n k" and a
# line with the n entries. Each n is random in nlo..nhi; cases stop early if the next n would push
# the total of n past 10^5, so the first line holds the real count.
# Size note: the stated limits allow 10^5 entries of size up to 10^9, which is about 1.1 MB, over
# the 900 KB input cap. So the tests with 10^5 entries use short values (vmode small, pos, allodd,
# fewodd, zero, neg), and the tests with values near 10^9 (vmode big) stop at about 6 * 10^4 entries.
# vmode (the entries):
#   small  - random in -9..9
#   pos    - random in 0..99
#   big    - random in -10^9..10^9, with the 2 extremes mixed in
#   neg    - random in -999..-1 (catches x % 2 == 1 with negative odd entries)
#   allodd - every entry odd, random in -99..99
#   fewodd - mostly even entries, about 1 in 50 odd
#   zero   - every entry 0 (no odd entry at all)
# kmode (how k is chosen; c = the number of odd entries):
#   yes    - a random k <= c with the same parity as c (a split exists); if c = 0, any k
#   parity - a random k <= c with the other parity (enough odd entries, wrong parity: NO)
#   trap   - k = 3 or 4 with the other parity than c (NO, and the cut search explodes)
#   few    - k > c (not enough odd entries: NO), when c < n
#   exact  - k = c (every booklet gets 1 odd entry), when c >= 1
#   rand   - uniform in 1..n
#   one    - k = 1
#   max    - k = n
import random
import sys

args = sys.stdin.readline().split()
seed, t, nlo, nhi = int(args[0]), int(args[1]), int(args[2]), int(args[3])
vmode = args[4] if len(args) > 4 else "small"
kmode = args[5] if len(args) > 5 else "rand"
rng = random.Random(seed)
LIMIT = 10**5
B = 10**9


def entry():
    if vmode == "small":
        return rng.randint(-9, 9)
    if vmode == "pos":
        return rng.randint(0, 99)
    if vmode == "big":
        r = rng.random()
        if r < 0.02:
            return B
        if r < 0.04:
            return -B
        if r < 0.06:
            return -B + 1
        return rng.randint(-B, B)
    if vmode == "neg":
        return rng.randint(-999, -1)
    if vmode == "allodd":
        return rng.choice([-1, 1]) * (2 * rng.randint(0, 49) + 1)
    if vmode == "fewodd":
        if rng.randint(1, 50) == 1:
            return 2 * rng.randint(-49, 49) + 1
        return 2 * rng.randint(-49, 49)
    if vmode == "zero":
        return 0
    raise SystemExit("unknown vmode " + vmode)


def pick_k(n, c):
    if kmode == "yes" and c >= 1:
        return rng.choice(range(1 if c % 2 == 1 else 2, c + 1, 2))
    if kmode == "parity" and c >= 2:
        return rng.choice(range(2 if c % 2 == 1 else 1, c, 2))
    if kmode == "trap" and c >= 5:
        return 4 if c % 2 == 1 else 3
    if kmode == "few" and c < n:
        return rng.randint(c + 1, n)
    if kmode == "exact" and c >= 1:
        return c
    if kmode == "one":
        return 1
    if kmode == "max":
        return n
    return rng.randint(1, n)


cases = []
total = 0
for _ in range(t):
    n = rng.randint(nlo, nhi)
    if total + n > LIMIT:
        break
    total += n
    a = [entry() for _ in range(n)]
    c = sum(1 for x in a if x % 2 != 0)
    cases.append((n, pick_k(n, c), a))
lines = [str(len(cases))]
for n, k, a in cases:
    lines.append(f"{n} {k}")
    lines.append(" ".join(map(str, a)))
sys.stdout.write("\n".join(lines) + "\n")
