# Args: seed n maxv b mode. Prints one test: "n b", then the n prices p[1..n].
# Size note: the statement allows n up to 2 * 10^5 and prices up to 10^9, but 2 * 10^5 values
# of 11 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use maxv <= 999,
# and the tests with prices near 10^9 use n up to 6 * 10^4.
# Modes:
#   random - every price uniform in 1..maxv (runs without a drop are short)
#   stairs - runs of random length 1..60 that never drop, each starting at a random low price
#   flat   - long runs of 1 repeated price, then a drop (equal prices must stay together)
#   sorted - the whole row never drops (only the budget limits a set)
#   long   - a few very long runs that never drop (the best set is long)
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv, b = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def run(length, lo):
    out, cur = [], lo
    for _ in range(length):
        cur = min(maxv, cur + rng.choice([0, 0, 1, rng.randint(0, max(1, maxv // 50))]))
        out.append(cur)
    return out


p = []
if mode == "random":
    p = [rng.randint(1, maxv) for _ in range(n)]
elif mode == "sorted":
    p = sorted(rng.randint(1, maxv) for _ in range(n))
elif mode == "flat":
    while len(p) < n:
        v = rng.randint(1, maxv)
        p += [v] * rng.randint(1, 50)
else:
    cap = 60 if mode == "stairs" else max(1, n // 3)
    while len(p) < n:
        p += run(rng.randint(1, cap), rng.randint(1, max(1, maxv // 2)))
p = p[:n]
print(n, b)
print(" ".join(map(str, p)))
