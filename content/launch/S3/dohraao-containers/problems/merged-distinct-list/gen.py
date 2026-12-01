# Args: seed m total maxv mode. Prints one test: m, then m lines "c p_1 ... p_c" with
# c >= 1, the c values adding up to total (m <= total), and prices in 1..maxv (maxv <= 10^6).
# Modes:
#   random   - prices anywhere in 1..maxv
#   dup      - only a few different prices, many repeats
#   up       - prices mostly rising, so the largest keeps changing
#   down     - prices mostly falling, so the smallest keeps changing
#   distinct - every price different (needs total <= maxv)
#   repeat   - each shop mostly repeats prices seen earlier
import random
import sys

args = sys.stdin.readline().split()
seed, m, total, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "dup":
    pool = [rng.randint(1, maxv) for _ in range(rng.randint(1, 6))]
    xs = [rng.choice(pool) for _ in range(total)]
elif mode in ("up", "down"):
    xs = sorted(rng.randint(1, maxv) for _ in range(total))
    if mode == "down":
        xs.reverse()
    for _ in range(total // 20):
        i, j = rng.randrange(total), rng.randrange(total)
        xs[i], xs[j] = xs[j], xs[i]
elif mode == "distinct":
    xs = rng.sample(range(1, maxv + 1), total)
elif mode == "repeat":
    xs = []
    for _ in range(total):
        if xs and rng.random() < 0.8:
            xs.append(rng.choice(xs))
        else:
            xs.append(rng.randint(1, maxv))
else:
    xs = [rng.randint(1, maxv) for _ in range(total)]
cuts = sorted(rng.sample(range(1, total), m - 1)) if m > 1 else []
bounds = [0] + cuts + [total]
lines = [str(m)]
for i in range(m):
    part = xs[bounds[i]:bounds[i + 1]]
    lines.append(str(len(part)) + " " + " ".join(map(str, part)))
print("\n".join(lines))
