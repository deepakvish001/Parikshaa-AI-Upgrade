# Args: seed t lo hi [mode]. Prints one test: t board sizes between lo and hi.
# Modes: rand (default, any sizes, repeats allowed), distinct (no repeats; needs t <= hi - lo + 1),
#        all (every size from lo to hi once, shuffled; t is ignored), small (adds a 1, 2 or 3 if missing).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "rand"
rng = random.Random(seed)
if mode == "all":
    ns = list(range(lo, hi + 1))
    rng.shuffle(ns)
elif mode == "distinct":
    ns = rng.sample(range(lo, hi + 1), t)
else:
    ns = [rng.randint(lo, hi) for _ in range(t)]
    if mode == "small" and not any(x < 4 for x in ns):
        ns[rng.randrange(t)] = rng.randint(1, 3)
assert 1 <= len(ns) <= 10 and all(1 <= x <= 10 for x in ns)
print(len(ns))
print("\n".join(map(str, ns)))
