# Args: seed n q mode. Prints one test: "n q", the n runs of overs 0..n-1, then q lines "l r" (0-based, l <= r).
# The largest tests (n = 10^5, q = 4 * 10^4) are about 760 KB, under the 900 KB cap.
# Modes:
#   random     - runs shaped like real overs (mostly 0..12, sometimes up to 36), random ranges
#   small      - runs 0..9, random ranges (the brute checks these)
#   zero_start - every range starts at over 0 (catches reading pre[l - 1] at l = 0)
#   last       - every range ends at the last over n - 1 (catches an exclusive r and a too-short pre)
#   single     - every range is 1 over (l = r)
#   whole      - every range is the whole log, 0 to n - 1
#   sixes      - every over is 36 runs and every range is the whole log: the biggest totals
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def over():
    x = rng.random()
    if x < 0.85:
        return rng.randint(0, 12)
    return rng.randint(13, 36)


if mode == "small":
    runs = [rng.randint(0, 9) for _ in range(n)]
elif mode == "sixes":
    runs = [36] * n
else:
    runs = [over() for _ in range(n)]


def one():
    if mode == "zero_start":
        return 0, rng.randint(0, n - 1)
    if mode == "last":
        return rng.randint(0, n - 1), n - 1
    if mode == "single":
        x = rng.randint(0, n - 1)
        return x, x
    if mode in ("whole", "sixes"):
        return 0, n - 1
    l, r = rng.randint(0, n - 1), rng.randint(0, n - 1)
    return min(l, r), max(l, r)


qs = [one() for _ in range(q)]
print("\n".join([f"{n} {q}", " ".join(map(str, runs))] + [f"{l} {r}" for l, r in qs]))
