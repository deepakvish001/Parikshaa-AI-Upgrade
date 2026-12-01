# Args: seed total mode. Prints one input: t, then t classes ("n k", then n scores).
# total is the sum of n over all classes (for 1-class modes: the single n).
# Scores up to 10^9 take 11 bytes each, so tests with such scores use total <= 85000 (1 MiB).
# Modes:
#   small  - up to 5 tiny classes, n 1..10, scores 1..20, k 1..40 (the brute checks these)
#   all    - 1 class, scores 1..99 and k = 2: every pair qualifies, about 2*10^10 pairs
#   most   - 1 class, scores 1..99 and a low k: most pairs qualify (int overflow, O(n^2) slow)
#   equal  - classes with many equal scores and k = 2 * score, or just above
#   many   - up to 10^4 short classes
#   random - random sizes, scores up to 10^9, k up to 2*10^9
import random
import sys

args = sys.stdin.readline().split()
seed, total = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)


def split(total, lo, hi):
    sizes = []
    while total > 0:
        s = min(total, rng.randint(lo, hi))
        sizes.append(s)
        total -= s
    return sizes


cls = []
if mode == "small":
    for _ in range(rng.randint(1, 5)):
        n = rng.randint(1, 10)
        cls.append((rng.randint(1, 40), [rng.randint(1, 20) for _ in range(n)]))
elif mode == "all":
    cls.append((2, [rng.randint(1, 99) for _ in range(total)]))
elif mode == "most":
    cls.append((rng.randint(20, 60), [rng.randint(1, 99) for _ in range(total)]))
elif mode == "equal":
    for n in split(total, 1, 20000):
        v = rng.randint(1, 10**9)
        vals = [v, v, v, rng.randint(1, 10**9)]
        cls.append((2 * v + rng.choice([0, 0, 1]), [rng.choice(vals) for _ in range(n)]))
else:
    sizes = split(total, 1, 20) if mode == "many" else split(total, 1, 40000)
    for n in sizes[:10**4]:
        top = rng.choice([50, 10**6, 10**9])
        a = [rng.randint(1, top) for _ in range(n)]
        cls.append((rng.randint(1, 2 * top), a))
lines = [str(len(cls))]
for k, a in cls:
    lines.append(f"{len(a)} {k}")
    lines.append(" ".join(map(str, a)))
print("\n".join(lines))
