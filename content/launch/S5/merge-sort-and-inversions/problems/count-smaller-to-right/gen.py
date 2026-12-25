# Args: seed n lo hi [mode]. Prints one test: n scores in lo..hi.
# Modes: random (default), sorted (every answer 0), reversed (all different where the range allows:
#        the answers are n-1, n-2, ..., 0), dup (only 3 different scores: equal scores must not count),
#        valley (high scores, then low, then high again: big counts that cross the middle),
#        lastmin (rising, but the last score is the lowest: every other student has exactly 1 lower one).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

if mode == "sorted":
    a = sorted(rng.randint(lo, hi) for _ in range(n))
elif mode == "reversed":
    if n <= hi - lo + 1:
        a = sorted(rng.sample(range(lo, hi + 1), n), reverse=True)
    else:
        a = sorted((rng.randint(lo, hi) for _ in range(n)), reverse=True)
elif mode == "lastmin":
    a = sorted(rng.randint(lo + 1, hi) for _ in range(n - 1)) + [lo]
elif mode == "dup":
    pool = [rng.randint(lo, hi) for _ in range(3)]
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "valley":
    mid = lo + (hi - lo) // 2
    third = n // 3
    a = [rng.randint(mid, hi) for _ in range(third)] + [rng.randint(lo, mid) for _ in range(n - 2 * third)] \
        + [rng.randint(mid, hi) for _ in range(third)]
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
