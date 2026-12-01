# Args: seed t n maxc maxe [mode]. Prints one test file with t evenings.
# n = 0 picks a random n in 1..7 per evening. Cooking times are in 1..maxc, eating times in 1..maxe.
# Modes: random (default),
#        trap (quick plates for quick eaters and slow plates for slow eaters: "cook shortest first" fails),
#        early (one friend eats for very long; the last plate is not the one that ends the evening),
#        same (every friend eats for the same time).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, maxc, maxe = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)

lines = [str(t)]
for _ in range(t):
    n = n0 if n0 > 0 else rng.randint(1, 7)
    ps = []
    if mode == "trap":
        for _ in range(n):
            c = rng.randint(1, maxc)
            e = max(1, min(maxe, c * maxe // maxc + rng.randint(-maxe // 20, maxe // 20)))
            ps.append((c, e))
    elif mode == "early":
        for _ in range(n):
            ps.append((rng.randint(1, maxc), rng.randint(1, max(1, maxe // 50))))
        ps[rng.randrange(n)] = (rng.randint(1, maxc), maxe)
    elif mode == "same":
        e = rng.randint(1, maxe)
        ps = [(rng.randint(1, maxc), e) for _ in range(n)]
    else:
        ps = [(rng.randint(1, maxc), rng.randint(1, maxe)) for _ in range(n)]
    rng.shuffle(ps)
    lines.append(str(n))
    for c, e in ps:
        lines.append(f"{c} {e}")
print("\n".join(lines))
