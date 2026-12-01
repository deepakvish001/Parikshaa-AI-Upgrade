# Args: seed t total mode [cap]. Prints t tests whose n values add up to exactly `total`
# (each n >= 1, and n <= cap when cap is given, so the brute force stays fast), each with a k.
# Modes for k:
#   random - k uniform in 0..n + 2 (sometimes k > n: -1)
#   mid    - 1 <= k < n when possible (fillers are needed and must avoid k)
#   eq     - k = n (the whole board is 0..n - 1)
#   zero   - k = 0 (0 must not appear)
#   big    - k > n, often huge, up to 10^9 (always -1)
#   edge   - k is n - 1, n or n + 1
#   mix    - each test picks one of the modes above
import random
import sys

args = sys.stdin.readline().split()
seed, t, total = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
cap = int(args[4]) if len(args) > 4 else 0
rng = random.Random(seed)

assert t <= total and (not cap or total <= t * cap)
sizes = [1] * t
if cap:
    open_ = [i for i in range(t) if sizes[i] < cap]
    for _ in range(total - t):
        i = rng.choice(open_)
        sizes[i] += 1
        if sizes[i] == cap:
            open_.remove(i)
else:
    extra = total - t
    cuts = sorted(rng.randint(0, extra) for _ in range(t - 1))
    for i, (a, b) in enumerate(zip([0] + cuts, cuts + [extra])):
        sizes[i] += b - a


def pick(n, md):
    if md == "mix":
        md = rng.choice(["random", "mid", "eq", "zero", "big", "edge"])
    if md == "mid":
        return rng.randint(1, n - 1) if n >= 2 else rng.randint(0, 1)
    if md == "eq":
        return n
    if md == "zero":
        return 0
    if md == "big":
        return rng.choice([n + 1, n + 2, rng.randint(n + 1, 10**9), 10**9])
    if md == "edge":
        return max(0, n + rng.choice([-1, 0, 1]))
    return rng.randint(0, n + 2)


print(t)
print("\n".join(f"{n} {pick(n, mode)}" for n in sizes))
