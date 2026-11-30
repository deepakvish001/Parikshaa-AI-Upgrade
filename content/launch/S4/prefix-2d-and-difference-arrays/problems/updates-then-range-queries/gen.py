# Args: seed n m q amode xmode umode qmode. Prints one test: "n m q", the n starting stocks a[1..n],
# then m update lines "l r x", then q question lines "l r".
# Size note: the stated limits are n, m, q <= 2 * 10^5, a[i] <= 10^9 and x <= 10^4, but a test at all
# limits at once would be far over the 900 KB input cap. So the tests with n = 2 * 10^5 use 1-digit
# stocks (amode digit/zero), the tests with large stocks (amode big/max) use a smaller n, and the
# tests with many updates and questions keep x short. The totals still pass 2^31 - 1.
# amode (starting stock a[i]):
#   digit - random in 0..9
#   zero  - every shelf starts empty
#   big   - random in 0..10^9
#   max   - every shelf holds 10^9
# xmode (packets per update):
#   digit - random in 1..9
#   big   - random in 1..10^4
#   max   - every update adds 10^4
# umode (update ranges) and qmode (question ranges):
#   rand   - l <= r uniform
#   full   - 1 n
#   wide   - l in the first tenth, r in the last tenth
#   edges  - l in 1..9, r in the last 9 shelves: almost every shelf, with short lines (the most work
#            for a slow loop that fits in 900 KB)
#   single - l = r
#   short  - r - l < 5
#   tail   - r = n (an update here writes d[n + 1])
#   first  - l = 1
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, q = int(args[0]), int(args[1]), int(args[2]), int(args[3])
amode = args[4] if len(args) > 4 else "digit"
xmode = args[5] if len(args) > 5 else "digit"
umode = args[6] if len(args) > 6 else "rand"
qmode = args[7] if len(args) > 7 else "rand"
rng = random.Random(seed)
A, X = 10**9, 10**4

if amode == "digit":
    a = [rng.randint(0, 9) for _ in range(n)]
elif amode == "zero":
    a = [0] * n
elif amode == "big":
    a = [rng.randint(0, A) for _ in range(n)]
elif amode == "max":
    a = [A] * n
else:
    raise SystemExit("unknown amode " + amode)


def pick(mode):
    if mode == "full":
        return 1, n
    if mode == "wide":
        return rng.randint(1, max(1, n // 10)), rng.randint(min(n, n - n // 10), n)
    if mode == "edges":
        return rng.randint(1, min(n, 9)), rng.randint(max(1, n - 8), n)
    if mode == "single":
        x = rng.randint(1, n)
        return x, x
    if mode == "short":
        l = rng.randint(1, n)
        return l, min(n, l + rng.randint(0, 4))
    if mode == "tail":
        return rng.randint(1, n), n
    if mode == "first":
        return 1, rng.randint(1, n)
    s, t = rng.randint(1, n), rng.randint(1, n)
    return min(s, t), max(s, t)


def amount():
    if xmode == "digit":
        return rng.randint(1, 9)
    if xmode == "max":
        return X
    return rng.randint(1, X)


lines = [f"{n} {m} {q}", " ".join(map(str, a))]
for _ in range(m):
    l, r = pick(umode)
    lines.append(f"{l} {r} {amount()}")
for _ in range(q):
    l, r = pick(qmode)
    lines.append(f"{l} {r}")
sys.stdout.write("\n".join(lines) + "\n")
