# Args: seed n q dmax rmax dmode qmode. Prints one test: "n q", then n lines "day rate" (days strictly
# increasing), then the q asked days on 1 line.
# Size note: the stated limits are n, q <= 2 * 10^5 and days and rates up to 10^9, but 2 * 10^5 changes
# of 2 ten-digit numbers are 4.4 MB, far over the 900 KB input cap. So the tests with many changes use
# days of at most 6 or 7 digits and 1- or 2-digit rates (small dmax, rmax), the tests with q near
# 2 * 10^5 use short asked days, and the tests with numbers near 10^9 stop at about 3 * 10^4 numbers.
# dmode (the change days, all in 1..dmax, strictly increasing):
#   rand   - n different random days
#   one    - the first change is on day 1, so no asked day is before it
#   late   - the first change is in the second half of 1..dmax
#   dense  - the days n, n + 1, ..., 2n - 1 (no gaps), clipped to dmax
# qmode (the asked days, in 1..dmax unless said):
#   rand   - uniform
#   on     - exactly a change day (catches < instead of <=)
#   between- strictly between 2 change days, or after the last
#   before - before the first change (answer -1)
#   tiny   - 1..9 (short lines for the largest q)
#   half   - half of them 1..99, half uniform in 1..dmax (short lines, answers all along the list)
#   mix    - a mix of rand, on, between and before
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, dmax, rmax = int(args[0]), int(args[1]), int(args[2]), int(args[3]), int(args[4])
dmode = args[5] if len(args) > 5 else "rand"
qmode = args[6] if len(args) > 6 else "mix"
rng = random.Random(seed)

if dmode == "one":
    days = [1] + sorted(rng.sample(range(2, dmax + 1), n - 1)) if n > 1 else [1]
elif dmode == "late":
    lo = dmax // 2
    days = sorted(rng.sample(range(lo, dmax + 1), n))
elif dmode == "dense":
    days = list(range(n, 2 * n))
else:
    days = sorted(rng.sample(range(1, dmax + 1), n))
rates = [rng.randint(1, rmax) for _ in range(n)]


def ask(qm):
    if qm == "mix":
        qm = rng.choice(["rand", "on", "between", "before"])
    if qm == "on":
        return rng.choice(days)
    if qm == "between":
        i = rng.randrange(n)
        hi = days[i + 1] - 1 if i + 1 < n else min(dmax, days[i] + 1000)
        if hi > days[i]:
            return rng.randint(days[i] + 1, hi)
        return days[i]
    if qm == "before":
        return rng.randint(1, days[0] - 1) if days[0] > 1 else 1
    if qm == "tiny":
        return rng.randint(1, 9)
    if qm == "half":
        return rng.randint(1, 99) if rng.random() < 0.5 else rng.randint(1, dmax)
    return rng.randint(1, dmax)


ts = [ask(qmode) for _ in range(q)]
lines = [f"{n} {q}"] + [f"{d} {r}" for d, r in zip(days, rates)] + [" ".join(map(str, ts))]
sys.stdout.write("\n".join(lines) + "\n")
