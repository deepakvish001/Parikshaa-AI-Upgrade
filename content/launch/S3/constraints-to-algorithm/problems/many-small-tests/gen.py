# Args: seed t mode. Prints one test.
# Modes:
#   small  - each van has 1..8 parcels with PIN codes 1..10 (brute can check it)
#   many   - every van has exactly 1 parcel, PIN codes anywhere in 1..10^6 (t up to 10^5)
#   repeat - vans of 1..6 parcels from the same 12 PIN codes, so a value left marked spoils later vans
#   big    - the total of 2 * 10^5 parcels split over t vans, PIN codes 1..999 (keeps input under 1 MiB)
#   wide   - the total of 10^5 parcels split over t vans, PIN codes anywhere in 1..10^6
import random
import sys

TOP = 10 ** 6
args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)


def split(total, parts):
    # parts sizes >= 1 that add up to total
    cuts = sorted(rng.sample(range(1, total), parts - 1))
    return [b - a for a, b in zip([0] + cuts, cuts + [total])]


if mode == "big":
    sizes = split(200000, t)
elif mode == "wide":
    sizes = split(100000, t)
elif mode == "many":
    sizes = [1] * t
elif mode == "repeat":
    sizes = [rng.randint(1, 6) for _ in range(t)]
else:
    sizes = [rng.randint(1, 8) for _ in range(t)]
pool = rng.sample(range(1, TOP + 1), 12)
lines = [str(t)]
for n in sizes:
    if mode == "small":
        vals = [rng.randint(1, 10) for _ in range(n)]
    elif mode == "repeat":
        vals = [rng.choice(pool) for _ in range(n)]
    elif mode == "big":
        vals = [rng.randint(1, 999) for _ in range(n)]
    else:
        vals = [rng.randint(1, TOP) for _ in range(n)]
    lines.append(str(n))
    lines.append(" ".join(map(str, vals)))
print("\n".join(lines))
