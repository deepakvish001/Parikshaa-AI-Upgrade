# Args: seed q maxn mode. Prints one test: q, then q values of n, 1 per line.
# A line with n = 10^18 is 20 bytes, so q = 4 * 10^4 such lines is about 800 KB, under the cap.
# Modes:
#   random - n uniform in 1..maxn
#   big    - n in maxn - 10^6 .. maxn
#   logu   - n = a random number of digits (1..19), then random digits: small and huge mixed
#   nearm  - n is k * M + d for d in -2..2 and (M - 1) / 2 + k * M: the answer is 0 or tiny
#   high   - n chosen so the answer is at least M / 6 (where dividing after the % breaks)
import random
import sys

M = 1000000007
args = sys.stdin.readline().split()
seed, q, maxn = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def answer(n):
    return n * (n + 1) * (2 * n + 1) // 6 % M


vals = []
while len(vals) < q:
    if mode == "big":
        n = rng.randint(max(1, maxn - 10**6), maxn)
    elif mode == "logu":
        d = rng.randint(1, len(str(maxn)))
        n = rng.randint(10 ** (d - 1), 10**d - 1)
    elif mode == "nearm":
        k = rng.randint(0, maxn // M)
        n = rng.choice([k * M + rng.randint(-2, 2), k * M + (M - 1) // 2])
    elif mode == "high":
        n = rng.randint(1, maxn)
        if answer(n) * 6 < M:
            continue
    else:
        n = rng.randint(1, maxn)
    if 1 <= n <= maxn:
        vals.append(n)
print(q)
print("\n".join(map(str, vals)))
