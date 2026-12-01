# Args: seed n maxv mode. Prints one test: "n T", then the n tiffin weights w[1..n].
# Size note: the statement allows n up to 2 * 10^5 and weights up to 10^9, but 2 * 10^5 values of
# 11 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use maxv = 999 (at most
# 4 bytes per value), and the tests with weights up to 10^9 use n up to 6 * 10^4.
# Modes:
#   random  - weights uniform in 1..maxv, T = the sum of 2 random weights (a pair usually exists early)
#   none    - every weight is odd and T is odd, so no 2 weights reach T: the answer is -1
#   late    - the first n - 1 weights are all below T / 2, so no pair among them; the last weight
#             completes a pair with a weight that occurs many times (the first copy must be printed)
#   half    - like late, but T is even and one copy of T / 2 sits early: it must not pair with itself
#   twopair - a pair with a small i and the largest j, and a pair with a larger i but a smaller j
#   samev   - every weight is the same value v; T = 2v, so the answer is 1 2
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def below(t, cnt, distinct):
    # cnt weights strictly below t / 2, from a pool of `distinct` values, so no 2 of them reach t
    hi = (t - 1) // 2
    pool = [rng.randint(1, hi) for _ in range(distinct)]
    return [rng.choice(pool) for _ in range(cnt)]


if mode == "none":
    w = [2 * rng.randint(0, (maxv - 1) // 2) + 1 for _ in range(n)]
    t = 2 * rng.randint(1, maxv) - 1
elif mode in ("late", "half"):
    t = maxv - maxv % 2 if mode == "half" else maxv  # every partner t - w[k] stays <= maxv
    w = below(t, n - 1, max(1, min(50, n // 4 + 1)))
    if mode == "half" and n >= 3:
        w[rng.randint(0, n // 3)] = t // 2
    k = rng.randint(0, n - 2) if n >= 2 else 0
    w.append(t - w[k])
elif mode == "twopair":
    t = maxv
    w = below(t, n, max(1, min(50, n // 4 + 1)))
    if n >= 4:
        w[-1] = t - w[0]
        mid = rng.randint(n // 2, n - 2)
        w[mid] = t - w[rng.randint(1, mid - 1)]
elif mode == "samev":
    v = rng.randint(1, maxv)
    w = [v] * n
    t = 2 * v
else:
    w = [rng.randint(1, maxv) for _ in range(n)]
    if n >= 2:
        i, j = rng.sample(range(n), 2)
        t = w[i] + w[j]
    else:
        t = rng.randint(2, 2 * maxv)
print(n, t)
print(" ".join(map(str, w)))
