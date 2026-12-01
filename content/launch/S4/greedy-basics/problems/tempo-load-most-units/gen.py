# Args: seed m cap maxc maxu mode. Prints one test: "m C", then m lines "c u".
# Size note: the statement allows m up to 10^5, c up to 10^9 and u up to 10^6. A line
# "1000000000 1000000" is 19 bytes, so the tests with m = 10^5 use maxc and maxu up to 999
# (at most 8 bytes a line), and the tests with the largest numbers use m up to 4 * 10^4.
# Modes:
#   random  - c uniform 1..maxc, u uniform 1..maxu, C = cap
#   inverse - the kinds with more crates have lighter crates (breaks "most crates first"
#             and "biggest kind total first")
#   sameu   - only a few different crate weights, many kinds share them
#   all     - C is exactly the number of crates (everything fits, nothing is left)
#   plenty  - C is larger than the number of crates
#   cut     - C ends inside a heavy kind, and that kind is larger than C allows (breaks
#             "load a kind only when it fits whole")
import random
import sys

args = sys.stdin.readline().split()
seed, m, cap, maxc, maxu = (int(x) for x in args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)

if mode == "inverse":
    cs = sorted(rng.randint(1, maxc) for _ in range(m))
    us = sorted((rng.randint(1, maxu) for _ in range(m)), reverse=True)
    kinds = list(zip(cs, us))
    rng.shuffle(kinds)
elif mode == "sameu":
    pool = [rng.randint(1, maxu) for _ in range(3)]
    kinds = [(rng.randint(1, maxc), rng.choice(pool)) for _ in range(m)]
else:
    kinds = [(rng.randint(1, maxc), rng.randint(1, maxu)) for _ in range(m)]
total = sum(c for c, _ in kinds)
if mode == "all":
    cap = total
elif mode == "plenty":
    cap = total + rng.randint(1, 1000)
elif mode == "cut":
    order = sorted(kinds, key=lambda k: -k[1])
    half = sum(c for c, _ in order[: max(1, m // 3)])
    cap = max(1, half - rng.randint(1, max(1, order[0][0])) if half > 1 else 1)
cap = max(1, min(cap, 10**9))
print(m, cap)
print("\n".join(f"{c} {u}" for c, u in kinds))
