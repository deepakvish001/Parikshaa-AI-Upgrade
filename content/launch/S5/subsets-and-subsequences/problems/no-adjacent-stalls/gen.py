# Args: seed n lo hi [mode]. Prints one test: n footfall values in lo..hi and a target S.
# best = the largest total of stalls with no two neighbours (found here with a small table,
# only to place S at interesting points).
# Modes (they choose S, and sometimes the values):
#   random  (default) S uniform in 0..best.
#   zero    S = 0: every choice counts, the empty one too (the biggest answers).
#   low     S in 0..best / 4: most choices count, little pruning.
#   max     S = best: only the best choices count.
#   over    S = best + 1: the answer is 0.
#   same    every value is lo, S uniform in 0..best.
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
assert 1 <= n <= 30 and 1 <= lo <= hi <= 10**6

a = [lo] * n if mode == "same" else [rng.randint(lo, hi) for _ in range(n)]
take, leave = 0, 0
for v in a:
    take, leave = leave + v, max(take, leave)
best = max(take, leave)

if mode == "zero":
    s = 0
elif mode == "low":
    s = rng.randint(0, best // 4)
elif mode == "max":
    s = best
elif mode == "over":
    s = best + 1
else:
    s = rng.randint(0, best)
assert 0 <= s <= 3 * 10**7
print(n, s)
print(" ".join(map(str, a)))
