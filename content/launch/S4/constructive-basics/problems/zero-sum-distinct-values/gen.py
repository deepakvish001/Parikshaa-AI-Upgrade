# Args: seed t total mode [cap]. Prints t tests whose n values add up to exactly `total`
# (each n >= 1, and n <= cap when cap is given, so the brute force stays fast).
# Modes:
#   random - sizes split at random
#   odd    - every n is odd (sizes are rounded to odd numbers; the last one takes the rest,
#            so total should have the parity of t)
#   even   - every n is even (total must be even and at least 2 * t)
#   ones   - most n are 1 (the answer -1), a few larger ones take the rest
import random
import sys

args = sys.stdin.readline().split()
seed, t, total = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
cap = int(args[4]) if len(args) > 4 else 0
rng = random.Random(seed)


def split(total, t, unit, low):
    # t parts, each >= low, each a multiple of unit away from low, adding up to total
    extra = (total - t * low) // unit
    assert extra >= 0 and t * low + extra * unit == total, (total, t, unit, low)
    parts = [low] * t
    limit = (cap - low) // unit if cap else None
    open_ = list(range(t))
    if cap:
        assert extra <= t * limit
        for _ in range(extra):
            i = rng.choice(open_)
            parts[i] += unit
            if (parts[i] - low) // unit == limit:
                open_.remove(i)
    else:
        cuts = sorted(rng.randint(0, extra) for _ in range(t - 1))
        for i, (a, b) in enumerate(zip([0] + cuts, cuts + [extra])):
            parts[i] += (b - a) * unit
    return parts


if mode == "odd":
    sizes = split(total, t, 2, 1)
elif mode == "even":
    sizes = split(total, t, 2, 2)
elif mode == "ones":
    big = max(1, t // 10)
    sizes = [1] * (t - big) + split(total - (t - big), big, 1, 1)
    rng.shuffle(sizes)
else:
    sizes = split(total, t, 1, 1)
assert sum(sizes) == total and all(s >= 1 for s in sizes)
print(t)
print("\n".join(map(str, sizes)))
