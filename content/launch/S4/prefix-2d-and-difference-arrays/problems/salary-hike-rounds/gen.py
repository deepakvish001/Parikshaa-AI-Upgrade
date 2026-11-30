# Args: seed n q maxa maxx mode. Prints one test: "n q", the n starting pays a[1..n], then q
# lines "l r x".
# Size note: the statement allows n and q up to 10^5, pays up to 10^9 and |x| up to 10^9, but
# 10^5 pays of 11 bytes plus 10^5 rounds of about 24 bytes are about 3.5 MB, far over the
# 900 KB test cap. So the tests with n = 10^5 use short pays (maxa = 99) and at most
# 3 * 10^4 short rounds, and the tests with values up to 10^9 use n and q up to 3 * 10^4.
# Modes:
#   random - a in 1..maxa, l <= r uniform, x in -maxx..maxx
#   raise  - like random, but every x is in 1..maxx (pays only grow: 64-bit tests)
#   cut    - like random, but every x is in -maxx..-1 (final pays can be negative)
#   full   - every pay is maxa and every round is l = 1, r = n, x = maxx (all tie, largest pay)
#   mirror - pays and rounds are symmetric (round (l, r) comes with (n+1-r, n+1-l)), so the
#            largest pay is usually reached at 2 places: the smaller index must win
#   point  - every round is a single worker, l = r
#   lastup - random small rounds, then the last worker alone gets a large raise
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, maxa, maxx = (int(t) for t in args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)


def seg():
    a, b = rng.randint(1, n), rng.randint(1, n)
    return min(a, b), max(a, b)


rounds = []
if mode == "full":
    a = [maxa] * n
    rounds = [(1, n, maxx)] * q
elif mode == "mirror":
    half = [rng.randint(1, maxa) for _ in range((n + 1) // 2)]
    a = half + half[: n // 2][::-1]
    while len(rounds) < q:
        l, r = seg()
        x = rng.randint(-maxx, maxx)
        rounds.append((l, r, x))
        if len(rounds) < q:
            rounds.append((n + 1 - r, n + 1 - l, x))
else:
    a = [rng.randint(1, maxa) for _ in range(n)]
    for j in range(q):
        if mode == "point":
            l = r = rng.randint(1, n)
        else:
            l, r = seg()
        if mode == "raise":
            x = rng.randint(1, maxx)
        elif mode == "cut":
            x = rng.randint(-maxx, -1)
        else:
            x = rng.randint(-maxx, maxx)
        if mode == "lastup" and j == q - 1:
            l, r, x = n, n, maxx
        rounds.append((l, r, x))
out = [f"{n} {q}", " ".join(map(str, a))]
out += [f"{l} {r} {x}" for l, r, x in rounds]
sys.stdout.write("\n".join(out) + "\n")
