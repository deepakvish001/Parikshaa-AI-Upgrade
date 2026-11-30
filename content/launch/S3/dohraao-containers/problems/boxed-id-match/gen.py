# Args: seed n mode. Prints one test: n, then list A (n different ids), then list B (n different ids).
# Modes:
#   random  - ids 1..10^9; some seats keep their id, some ids move, some are new
#   small   - ids 1..300, so both cached (up to 127) and uncached Integer values appear
#   edge    - ids 100..160, right around the Integer cache limit 127 / 128
#   big     - ids near 10^9
#   same    - B is exactly A
#   moved   - B is A shuffled, so every id is found but few seats match
#   disjoint- 6-digit ids, A and B share no id (the inner loop of a nested search never stops early)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
M = 10**9
if mode == "disjoint":
    a = rng.sample(range(100000, 550000), n)
    b = rng.sample(range(550000, 1000000), n)
else:
    lo, hi = {"small": (1, 300), "edge": (100, 160), "big": (M - 3 * n - 5, M)}.get(mode, (1, M))
    hi = max(hi, lo + 2 * n + 5)
    a = rng.sample(range(lo, hi + 1), n)
    if mode == "same":
        b = a[:]
    elif mode == "moved":
        b = a[:]
        rng.shuffle(b)
    else:
        aset = set(a)
        stay = [i for i in range(n) if rng.random() < 0.4]
        stayset = set(stay)
        others = [i for i in range(n) if i not in stayset]
        moved = [a[i] for i in others if rng.random() < 0.5]
        fresh = set()
        while len(fresh) < len(others) - len(moved):
            v = rng.randint(lo, hi)
            if v not in aset:
                fresh.add(v)
        fill = moved + sorted(fresh)
        rng.shuffle(fill)
        b = a[:]
        for i, v in zip(others, fill):
            b[i] = v
print(n)
print(" ".join(map(str, a)))
print(" ".join(map(str, b)))
