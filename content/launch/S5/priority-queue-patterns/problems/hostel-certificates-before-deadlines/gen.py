# Args: seed t n maxd maxe [mode]. Prints one test file with t seasons.
# n = 0 picks a random n in 1..8 per season. Lengths are in 1..maxd, deadlines in 1..maxe.
# Modes: random (default),
#        tight (deadlines close to the running total of a random order: many swaps happen),
#        early (long courses with early deadlines, then many short ones: the long ones must go),
#        exact (deadlines equal to the running totals of a shuffled plan: finishing ON the day counts),
#        late (only a few courses can ever fit: most have d > e or very early deadlines),
#        shared (only a handful of different deadlines, so very many ties on e),
#        bait (blocks of one long course that just fits, then short ones with slightly later deadlines:
#              keeping the long one, or dropping the newest course, loses certificates).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, maxd, maxe = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)

lines = [str(t)]
for _ in range(t):
    n = n0 if n0 > 0 else rng.randint(1, 8)
    cs = []
    if mode == "tight":
        run = 0
        for _ in range(n):
            d = rng.randint(1, maxd)
            run += d
            e = max(1, min(maxe, run - rng.randint(-maxd, maxd) // 2 * rng.randint(0, 2)))
            cs.append((d, e))
    elif mode == "early":
        k = max(1, n // 4)
        for _ in range(k):
            cs.append((rng.randint(maxd // 2 + 1, maxd), rng.randint(maxd, 2 * maxd)))
        for _ in range(n - k):
            cs.append((rng.randint(1, max(1, maxd // 10)), rng.randint(maxd, min(maxe, 3 * maxd))))
    elif mode == "exact":
        run = 0
        for _ in range(n):
            d = rng.randint(1, maxd)
            run += d
            cs.append((d, min(maxe, run)))
    elif mode == "shared":
        days = sorted(rng.randint(1, maxe) for _ in range(5))
        cs = [(rng.randint(1, maxd), rng.choice(days)) for _ in range(n)]
    elif mode == "bait":
        run = 0
        while len(cs) < n:
            long = rng.randint(maxd // 2 + 1, maxd)
            cs.append((long, min(maxe, run + long)))
            added = 0
            for k in range(1, 5):
                d = rng.randint(1, max(1, maxd // 8))
                added += d
                cs.append((d, min(maxe, run + long + k)))
            run += added
        del cs[n:]
    elif mode == "late":
        for _ in range(n):
            e = rng.randint(1, maxe)
            d = rng.randint(1, maxd) if rng.random() < 0.3 else e + rng.randint(1, maxd)
            cs.append((min(d, 10**9), e))
    else:
        cs = [(rng.randint(1, maxd), rng.randint(1, maxe)) for _ in range(n)]
    rng.shuffle(cs)
    lines.append(str(n))
    for d, e in cs:
        lines.append(f"{d} {e}")
print("\n".join(lines))
