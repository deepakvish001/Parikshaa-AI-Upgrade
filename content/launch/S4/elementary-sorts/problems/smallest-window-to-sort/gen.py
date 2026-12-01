# Args: seed n maxv mode l r (l = r = -1: a random block). Prints one test: "n", then the n heights h[1..n] in cm.
# Size note: heights are at most 300, so a height plus a space is at most 4 bytes and
# n = 2 * 10^5 heights stay near 800 KB, under the 900 KB cap.
# Modes:
#   random  - every value uniform in 1..maxv (the window is usually almost everything)
#   sorted  - non-decreasing (answer 0 0)
#   block   - sorted, then the block at 0-based l..r (from the args, or random when l = -1) is shuffled
#   swap    - sorted distinct-ish values, then 2 far apart positions are swapped
#   plateau - sorted with long runs of equal values; a block inside is shuffled, so equal values
#             touch the window from both sides (a strict / non-strict test)
#   reversed- non-increasing
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
fixed = (int(args[4]), int(args[5])) if len(args) > 5 and int(args[4]) >= 0 else None

if mode == "sorted":
    a = sorted(rng.randint(1, maxv) for _ in range(n))
elif mode == "reversed":
    a = sorted((rng.randint(1, maxv) for _ in range(n)), reverse=True)
elif mode in ("block", "plateau"):
    if mode == "plateau":
        kinds = sorted(rng.sample(range(1, maxv + 1), min(maxv, max(2, min(40, n // 50 + 2)))))
        a = sorted(rng.choice(kinds) for _ in range(n))
    else:
        a = sorted(rng.randint(1, maxv) for _ in range(n))
    if fixed:
        l, r = fixed
    else:
        l = rng.randrange(n)
        r = min(n - 1, l + rng.randint(1, max(1, n // 3)))
    mid = a[l:r + 1]
    rng.shuffle(mid)
    a[l:r + 1] = mid
elif mode == "swap":
    a = sorted(rng.randint(1, maxv) for _ in range(n))
    if n >= 2:
        i = rng.randrange(n // 2)
        j = rng.randrange(n // 2, n)
        a[i], a[j] = a[j], a[i]
else:
    a = [rng.randint(1, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
