# Args: seed t mode. Prints one test: t, then for each row a line with n and a line
# with n slab heights.
# Modes:
#   small  - n from 1 to 8, heights 1..6 (the brute checks it; many equal neighbours)
#   flat   - n from 1 to 10, heights from only 2 values, so equal neighbours are common
#   drop   - a high slab near 10^9 first, then low slabs: the totals pass 2^31
#   big    - 80000 slabs in all, split over t rows, heights anywhere in 1..10^9
#   tiny   - 2 * 10^5 slabs in all, split over t rows, heights 1..999
#   sorted - 2 * 10^5 slabs in all, split over t rows, already non-decreasing with
#            many equal neighbours, heights 1..999
#   down   - 80000 slabs in all, split over t rows, heights going down from 10^9
#   peak   - 2 * 10^5 slabs in all, split over t rows: 10^9 first, then all 1 (the
#            largest totals, about 2 * 10^14 for 1 row)
# (the height ranges keep every input under 1 MiB)
import random
import sys

TOP = 10 ** 9
args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)


def split(total, parts):
    if parts == 1:
        return [total]
    cuts = sorted(rng.sample(range(1, total), parts - 1))
    return [b - a for a, b in zip([0] + cuts, cuts + [total])]


if mode in ("big", "down"):
    sizes = split(80000, t)
elif mode in ("tiny", "sorted", "peak"):
    sizes = split(200000, t)
elif mode == "drop":
    sizes = [rng.randint(2, 10) for _ in range(t)]
elif mode == "flat":
    sizes = [rng.randint(1, 10) for _ in range(t)]
else:
    sizes = [rng.randint(1, 8) for _ in range(t)]
lines = [str(t)]
for n in sizes:
    if mode == "small":
        a = [rng.randint(1, 6) for _ in range(n)]
    elif mode == "flat":
        lo = rng.randint(1, 5)
        a = [rng.choice([lo, lo + 1]) for _ in range(n)]
    elif mode == "drop":
        a = [rng.randint(TOP - 1000, TOP)] + [rng.randint(1, 1000) for _ in range(n - 1)]
    elif mode == "big":
        a = [rng.randint(1, TOP) for _ in range(n)]
    elif mode == "tiny":
        a = [rng.randint(1, 999) for _ in range(n)]
    elif mode == "peak":
        a = [TOP] + [1] * (n - 1)
    elif mode == "sorted":
        a = sorted(rng.randint(1, 999) for _ in range(n))
    else:
        a = sorted((rng.randint(1, TOP) for _ in range(n)), reverse=True)
    lines.append(str(n))
    lines.append(" ".join(map(str, a)))
print("\n".join(lines))
