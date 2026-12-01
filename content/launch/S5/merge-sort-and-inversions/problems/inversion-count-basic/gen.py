# Args: seed n lo hi [mode]. Prints one test: n coach numbers in lo..hi.
# Modes: random (default), sorted, reversed (all different and strictly decreasing: the most pairs),
#        dup (only 3 different numbers: many equal pairs, which never count),
#        nearly (sorted, then a few random swaps), blocks (decreasing blocks of equal numbers).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

if mode == "reversed":
    a = sorted(rng.sample(range(lo, hi + 1), n), reverse=True)
elif mode == "sorted":
    a = sorted(rng.randint(lo, hi) for _ in range(n))
elif mode == "dup":
    pool = [rng.randint(lo, hi) for _ in range(3)]
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "nearly":
    a = sorted(rng.randint(lo, hi) for _ in range(n))
    for _ in range(max(1, n // 50)):
        x, y = rng.randrange(n), rng.randrange(n)
        a[x], a[y] = a[y], a[x]
elif mode == "blocks":
    vals = sorted(rng.sample(range(lo, hi + 1), min(hi - lo + 1, max(1, n // 5))), reverse=True)
    a = []
    for v in vals:
        a += [v] * rng.randint(1, 9)
    a = a[:n]
    while len(a) < n:
        a.append(vals[-1])
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
