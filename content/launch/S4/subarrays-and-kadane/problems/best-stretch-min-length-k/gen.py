# Args: seed n k vmode. Prints one test: "n k", then the n daily results p[1..n] of the mess.
# k: a number from 1 to n, or -1 for k = n, or -2 for a random k in 1..n.
# Size note: the stated limits are n <= 2 * 10^5 and |p[i]| <= 10^9, but 2 * 10^5 values of 10 digits
# would be far over the 900 KB input cap. So the tests with n near 2 * 10^5 use 1-digit results (or
# 1-digit background with a few planted runs), and the tests with results near 10^9 on every day stop
# at 7 * 10^4 days (about 840 KB).
# vmode (the daily results):
#   digit   - random in -9..9
#   big     - random in -10^9..10^9
#   pos     - random in 0..9: the best stretch is all n days
#   neg     - random in -9..-1: every day loses
#   max     - every day +10^9 (the largest answer)
#   min     - every day -10^9 (the most negative answer)
#   zero    - every result is 0
#   spike   - losing days in -9..-1, with 1 run of exactly k - 1 days of +9 (when k >= 2) flanked
#             by -9: the best block of k - 1 days beats every block of k days or more
#   longrun - losing days in -9..3, with 1 run of about 3k + 5 days in 1..9: the best stretch is much
#             longer than k
#   mostneg - random in -9..2
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
vmode = args[3] if len(args) > 3 else "digit"
rng = random.Random(seed)
V = 10**9
if k == -1:
    k = n
elif k == -2:
    k = rng.randint(1, n)

if vmode == "digit":
    p = [rng.randint(-9, 9) for _ in range(n)]
elif vmode == "big":
    p = [rng.randint(-V, V) for _ in range(n)]
elif vmode == "pos":
    p = [rng.randint(0, 9) for _ in range(n)]
elif vmode == "neg":
    p = [rng.randint(-9, -1) for _ in range(n)]
elif vmode == "max":
    p = [V] * n
elif vmode == "min":
    p = [-V] * n
elif vmode == "zero":
    p = [0] * n
elif vmode == "spike":
    p = [rng.randint(-9, -1) for _ in range(n)]
    if k >= 2 and k + 1 <= n:
        s = rng.randint(1, n - k)
        for j in range(s, s + k - 1):
            p[j] = 9
        p[s - 1] = -9
        if s + k - 1 < n:
            p[s + k - 1] = -9
elif vmode == "longrun":
    p = [rng.randint(-9, 3) for _ in range(n)]
    L = min(n, 3 * k + 5)
    s = rng.randint(0, n - L)
    for j in range(s, s + L):
        p[j] = rng.randint(1, 9)
elif vmode == "mostneg":
    p = [rng.randint(-9, 2) for _ in range(n)]
else:
    raise SystemExit("unknown vmode " + vmode)

sys.stdout.write(f"{n} {k}\n" + " ".join(map(str, p)) + "\n")
