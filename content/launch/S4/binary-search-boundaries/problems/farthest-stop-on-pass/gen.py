# Args: seed n q fmode qmode. Prints one test: "n q", the n - 1 fares, then q lines "l B".
# Size note: the stated limits are n <= 2 * 10^5, q <= 2 * 10^5, fares up to 10^9 and B up to 10^15, but a test at
# all of them at once would be several MB, far over the 900 KB input cap. So the tests with n near 2 * 10^5 use
# 1-digit fares (fmode digit, one), the tests with q = 2 * 10^5 use a small n, and the tests with 10-digit fares
# stop at about 6 * 10^4 stops.
# fmode (the fares between neighbouring stops):
#   digit  - random in 1..9
#   one    - every fare is 1
#   mix    - random in 1..10^4
#   big    - random in 1..10^9
#   max    - every fare is 10^9 (the largest totals, past 2^31 - 1)
# qmode (the riders):
#   rand   - l random, B random up to a little more than the fare to the last stop
#   zero   - B = 0: the rider cannot leave stop l
#   exact  - B is exactly the fare from l to a random stop r: the answer is r
#   below  - B is 1 less than the fare from l to a random stop r > l: the answer is r - 1
#   far    - l in 1..10 and B just enough to reach the last stop (the longest walk for a slow solution)
#   late   - l in 1..100 and B enough for a random stop in the last tenth (long walks, varied answers)
#   end    - l = n: the answer is n
#   huge   - B = 10^15
#   tight  - B is the fare of just the next step, or 1 more or less (off-by-one right next to stop l)
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
fmode = args[3] if len(args) > 3 else "digit"
qmode = args[4] if len(args) > 4 else "rand"
rng = random.Random(seed)
V = 10**9

if fmode == "digit":
    f = [rng.randint(1, 9) for _ in range(n - 1)]
elif fmode == "one":
    f = [1] * (n - 1)
elif fmode == "mix":
    f = [rng.randint(1, 10**4) for _ in range(n - 1)]
elif fmode == "big":
    f = [rng.randint(1, V) for _ in range(n - 1)]
elif fmode == "max":
    f = [V] * (n - 1)
else:
    raise SystemExit("unknown fmode " + fmode)

P = [0] * (n + 1)   # P[i] = fare from stop 1 to stop i
for i in range(1, n):
    P[i + 1] = P[i] + f[i - 1]


def rider():
    if qmode == "zero":
        return rng.randint(1, n), 0
    if qmode == "exact":
        l = rng.randint(1, n)
        r = rng.randint(l, n)
        return l, P[r] - P[l]
    if qmode == "below":
        l = rng.randint(1, n - 1)
        r = rng.randint(l + 1, n)
        return l, P[r] - P[l] - 1
    if qmode == "far":
        l = rng.randint(1, min(n, 10))
        return l, P[n] - P[l] + rng.randint(0, 9)
    if qmode == "late":
        l = rng.randint(1, min(n, 100))
        r = rng.randint(max(l, n - n // 10), n)
        return l, P[r] - P[l] + rng.randint(0, f[r - 1] if r < n else 9)
    if qmode == "end":
        return n, rng.randint(0, 10**15)
    if qmode == "tight":
        l = rng.randint(1, n - 1)
        return l, max(0, f[l - 1] + rng.choice([-1, 0, 1]))
    if qmode == "huge":
        return rng.randint(1, n), 10**15
    l = rng.randint(1, n)
    return l, rng.randint(0, P[n] - P[l] + 10)


lines = [f"{n} {q}", " ".join(map(str, f))]
for _ in range(q):
    l, b = rider()
    lines.append(f"{l} {b}")
sys.stdout.write("\n".join(lines) + "\n")
