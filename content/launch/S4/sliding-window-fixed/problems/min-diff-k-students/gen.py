# Args: seed n k hmode. Prints one test: "n k", then the n heights h[1..n] in millimetres (1000..2000).
# k = 0 means k = n // 2 (at least 1): the slow scan of every window does about n * n / 4 steps.
# hmode (the heights):
#   rand    - uniform in 1000..2000
#   dup     - from only 12 different heights, so many students share a height (the answer is often 0)
#   sorted  - rand, then sorted ascending (already in order: forgetting to sort does not hurt here)
#   desc    - rand, then sorted descending
#   cluster - spread-out heights with a tight group of k heights scattered among them; the tight group
#             is never next to each other in the input (catches windows over the unsorted order)
#   ends    - every height is 1000 or 2000
#   same    - every student has the same height
#   steps   - heights 1000, 1000 + d, 1000 + 2d, ... in random order, d = 1000 // n (at least 1)
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
hmode = args[3] if len(args) > 3 else "rand"
rng = random.Random(seed)
if k == 0:
    k = max(1, n // 2)
LO, HI = 1000, 2000

if hmode == "rand":
    h = [rng.randint(LO, HI) for _ in range(n)]
elif hmode == "dup":
    pool = [rng.randint(LO, HI) for _ in range(12)]
    h = [rng.choice(pool) for _ in range(n)]
elif hmode == "sorted":
    h = sorted(rng.randint(LO, HI) for _ in range(n))
elif hmode == "desc":
    h = sorted((rng.randint(LO, HI) for _ in range(n)), reverse=True)
elif hmode == "cluster":
    base = rng.randint(1400, 1600)
    tight = [base + rng.randint(0, 3) for _ in range(k)]
    rest = [rng.choice([rng.randint(LO, 1300), rng.randint(1700, HI)]) for _ in range(n - k)]
    h = [0] * n
    # put the tight heights on every second place first, so no 2 of them stand next to each other
    places = list(range(0, n, 2))
    rng.shuffle(places)
    extra = [i for i in range(n) if i % 2 == 1]
    rng.shuffle(extra)
    places = (places + extra)[:k]
    used = set(places)
    for idx, v in zip(places, tight):
        h[idx] = v
    others = [i for i in range(n) if i not in used]
    for idx, v in zip(others, rest):
        h[idx] = v
elif hmode == "ends":
    h = [rng.choice([LO, HI]) for _ in range(n)]
elif hmode == "same":
    v = rng.randint(LO, HI)
    h = [v] * n
elif hmode == "steps":
    d = max(1, 1000 // n)
    h = [min(HI, LO + i * d) for i in range(n)]
    rng.shuffle(h)
else:
    raise SystemExit("unknown hmode " + hmode)

sys.stdout.write(f"{n} {k}\n" + " ".join(map(str, h)) + "\n")
