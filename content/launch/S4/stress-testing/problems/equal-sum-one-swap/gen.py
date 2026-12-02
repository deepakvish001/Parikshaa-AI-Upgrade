# Args: seed n m mode [V]. Prints one test: "n m", the n balances of branch A, the m balances of
# branch B. Every balance is in -V..V (V defaults to 10^9 and is at most 10^9).
# Size note: the stated limits are n, m <= 2 * 10^5 and |balance| <= 10^9, but 4 * 10^5 balances
# of 10 digits would be far over the 900 KB input cap. So the tests with n + m near 2 * 10^5 use
# 3-digit balances (V = 999, or the ranges of the modes last and nopair), and the tests with
# 10-digit balances stop at n + m of about 7 * 10^4.
# The modes:
#   rand   - every balance random in -V..V (a swap may or may not exist)
#   plant  - random, then 1 pair (i, j) is set so that swapping a[i] and b[j] works
#   plantfar - like plant, but the planted a[i] - b[j] is about 1.8 * V, so SA - SB is about 3.6 * V:
#              with V = 10^9 that gap is past 2^31 - 1 (catches int totals)
#   odd    - random with an odd difference of the totals, so the answer is -1 (catches a missing
#            parity check, which then finds a pair for (SA - SB) // 2)
#   equal  - B is A shuffled: the totals are already equal and equal balances exist
#   last   - A in 400..999 and B in 0..99, all multiples of 4, except a[n] and b[m]: (n, m) is the
#            only pair that works (the most work for checking all pairs)
#   nopair - A in 500..999, B in 0..99, an even difference and no pair at all (also the most work)
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, mode = int(args[0]), int(args[1]), int(args[2]), args[3]
V = int(args[4]) if len(args) > 4 else 10**9
rng = random.Random(seed)


def rnd(k):
    return [rng.randint(-V, V) for _ in range(k)]


def rebalance(xs, ys, k, limit):
    # change values of xs (lower) or ys (raise) until |sum(xs) - sum(ys) - k| <= limit, staying in -V..V
    K = sum(xs) - sum(ys) - k
    tries = 0
    while abs(K) > limit and tries < 10**6:
        tries += 1
        if xs and (not ys or rng.random() < 0.5):
            i = rng.randrange(len(xs))
            new = max(-V, min(V, xs[i] - K))
            K -= xs[i] - new
            xs[i] = new
        elif ys:
            j = rng.randrange(len(ys))
            new = max(-V, min(V, ys[j] + K))
            K -= new - ys[j]
            ys[j] = new
        else:
            break
    return K


if mode == "rand":
    a, b = rnd(n), rnd(m)
elif mode == "plant":
    a2, b2 = rnd(n - 1), rnd(m - 1)
    K = rebalance(a2, b2, 0, V // 2)   # K = SA' - SB'
    bj = rng.randint(-(V // 2), V // 2)
    ai = bj + K
    i, j = rng.randint(0, n - 1), rng.randint(0, m - 1)
    a = a2[:i] + [ai] + a2[i:]
    b = b2[:j] + [bj] + b2[j:]
elif mode == "plantfar":
    a2, b2 = rnd(n - 1), rnd(m - 1)
    K = rebalance(a2, b2, 18 * V // 10, V // 10) + 18 * V // 10   # K = SA' - SB', about 1.8 * V
    bj = -V + rng.randint(0, max(0, 2 * V - K))
    ai = bj + K
    i, j = rng.randint(0, n - 1), rng.randint(0, m - 1)
    a = a2[:i] + [ai] + a2[i:]
    b = b2[:j] + [bj] + b2[j:]
elif mode == "odd":
    a, b = rnd(n), rnd(m)
    if (sum(a) - sum(b)) % 2 == 0:
        a[0] += 1 if a[0] < V else -1
elif mode == "equal":
    a = rnd(n)
    b = a[:]
    rng.shuffle(b)
elif mode == "last":
    a = [4 * rng.randint(100, 249) for _ in range(n - 1)]
    b = [4 * rng.randint(0, 24) for _ in range(m - 1)]
    bm = 4 * rng.randint(0, 24) + 1
    a = a + [bm + sum(a) - sum(b)]
    b = b + [bm]
elif mode == "nopair":
    a = [rng.randint(500, 999) for _ in range(n)]
    b = [rng.randint(0, 99) for _ in range(m)]
    if (sum(a) - sum(b)) % 2:
        a[0] += 1 if a[0] < 999 else -1
else:
    raise SystemExit("unknown mode " + mode)
sys.stdout.write("%d %d\n%s\n%s\n" % (n, m, " ".join(map(str, a)), " ".join(map(str, b))))
