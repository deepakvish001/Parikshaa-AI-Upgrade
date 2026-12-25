import random
import sys

# Args: seed n W k lo hi [kind]. kind exact: parcels that fill trips exactly, where a
# greedy packing needs more; crown: two sides, everyone bad with all but one of the
# other side; ring: bad pairs in an odd ring; mixed: large parcels with a few bad pairs.
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, W, k, lo, hi = A[1], A[2], A[3], A[4], A[5]
kind = A[6] if len(A) > 6 else ""


def first_fit(w):
    bags = []
    for x in sorted(w, reverse=True):
        for i, b in enumerate(bags):
            if b + x <= W:
                bags[i] += x
                break
        else:
            bags.append(x)
    return len(bags)


def fullest_first(w):
    left, trips = list(range(len(w))), 0
    while left:
        best, pick = 0, 0
        for mask in range(1, 1 << len(left)):
            s = sum(w[p] for j, p in enumerate(left) if mask >> j & 1)
            if best < s <= W:
                best, pick = s, mask
        left = [p for j, p in enumerate(left) if not pick >> j & 1]
        trips += 1
    return trips


if kind == "exact":
    bins = 4
    for attempt in range(400):
        w = []
        for b in range(bins):
            size = n // bins + (1 if b < n % bins else 0)
            cuts = [0] + sorted(rng.sample(range(1, W), size - 1)) + [W]
            w += [cuts[i + 1] - cuts[i] for i in range(size)]
        if first_fit(w) > bins and fullest_first(w) > bins:
            break
    rng.shuffle(w)
    print(n, W, 0)
    print(*w)
    sys.exit()
if kind in ("crown", "ring"):
    w = arr(n, lo, hi)
    if kind == "crown":
        pairs = [(2 * i + 1, 2 * j + 2) for i in range(n // 2) for j in range(n // 2) if i != j]
    else:
        ids = rng.sample(range(1, n + 1), n - 1 + n % 2)
        pairs = [(ids[i], ids[(i + 1) % len(ids)]) for i in range(len(ids))]
    print(n, W, len(pairs))
    print(*w)
    for row in pairs:
        print(*row)
    sys.exit()
print(n, W, k)
print(*arr(n, lo, hi))
for _ in range(k):
    print(*rng.sample(range(1, n + 1), 2))
