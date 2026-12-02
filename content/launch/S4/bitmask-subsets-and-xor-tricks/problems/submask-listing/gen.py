# Args: seed q maxbit kmax mode. Prints one test: q, then q masks, 1 per line.
# Every mask uses only bits 0 .. maxbit - 1 (maxbit <= 20) and has at most kmax set bits.
# The total count of submasks, the sum of 2^popcount(m), is kept at most 80000 (the statement's
# bound), so the output stays under about 700 KB; masks are cut to fewer bits if needed.
# Modes:
#   random - popcount uniform in 0..kmax, bits at random positions
#   high   - bit maxbit - 1 is always set, plus up to kmax - 1 more (large m, few submasks)
#   dense  - popcount exactly kmax
#   zero   - about a third of the masks are 0
#   one    - a single mask with kmax bits (q is ignored)
#   top2   - bit 19 plus 1 more bit, at 10 or above (masks near 2^20 with only 4 submasks)
import random
import sys

args = sys.stdin.readline().split()
seed, q, maxbit, kmax = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
BUDGET = 80000
if mode == "one":
    q = 1
masks = []
left = BUDGET
for k in range(q):
    remaining = q - k - 1
    if mode == "zero" and rng.random() < 0.34:
        pc, forced = 0, []
    elif mode == "high":
        pc, forced = rng.randint(1, kmax), [maxbit - 1]
    elif mode == "top2":
        pc, forced = 2, [maxbit - 1, rng.randint(10, maxbit - 2)]
    elif mode in ("dense", "one"):
        pc, forced = kmax, []
    else:
        pc, forced = rng.randint(0, kmax), []
    # keep room for at least 1 submask for each mask still to come
    while pc > 0 and (1 << pc) > left - remaining:
        pc -= 1
    bits = set(forced[:pc])
    while len(bits) < pc:
        bits.add(rng.randrange(maxbit))
    m = 0
    for b in bits:
        m |= 1 << b
    masks.append(m)
    left -= 1 << pc
print(len(masks))
print("\n".join(map(str, masks)))
