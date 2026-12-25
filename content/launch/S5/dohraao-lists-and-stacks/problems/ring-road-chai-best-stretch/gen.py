# Args: seed n k lo hi [mode]. Prints one test: n and k, then n earnings in lo..hi (never all
# zero by accident is fine). Modes:
#   random (default); plus (mostly positive: long sums, 64-bit totals);
#   minus (every earning negative: the answer is the single best stop);
#   wrap (good stops at both ends of the list, bad ones in the middle: the best stretch wraps);
#   steps (earnings that rise slowly, so the best stretch is as long as allowed);
#   island (one block of good stops longer than k, placed across the end of the list, with losing
#   stops elsewhere: forgetting the limit k, or the wrap, gives a different total).
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)

if mode == "plus":
    a = [rng.randint(max(lo, (hi * 3) // 4), hi) if rng.random() < 0.9 else rng.randint(lo, hi) for _ in range(n)]
elif mode == "minus":
    a = [rng.randint(lo, min(hi, -1)) for _ in range(n)]
elif mode == "wrap":
    edge = max(1, n // 5)
    a = []
    for i in range(n):
        if i < edge or i >= n - edge:
            a.append(rng.randint(max(lo, hi // 2), hi))
        else:
            a.append(rng.randint(lo, min(hi, lo // 2)))
elif mode == "island":
    size = min(n, k + max(1, k // 2))
    a = [rng.randint(lo, min(hi, -1)) for _ in range(n)]
    for i in range(n - size // 2, n - size // 2 + size):
        a[i % n] = rng.randint(max(1, hi // 2), hi)
elif mode == "steps":
    a = [rng.randint(max(lo, 0), hi) if rng.random() < 0.7 else rng.randint(lo, 0) for _ in range(n)]
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n, k)
print(" ".join(map(str, a)))
