# Args: seed n k lo hi [mode]. Prints one test: n parcels, k trucks, weights in 1..10^6.
# Modes:
#   rand (default): weights in lo..hi, then one parcel changes a little so that k divides the total.
#   raw:    weights in lo..hi as they come (k often does not divide the total).
#   plant:  a YES case: k trucks with the same load T (lo <= T <= hi when possible), parcels shuffled.
#   nodiv:  a planted YES case, then one parcel gets 1..k-1 more, so k does not divide the total.
#   mult:   every weight is a multiple of g (the smallest prime factor of k), k divides the total, but
#           the target is not a multiple of g: NO, and the search must look at many subsets before it
#           knows (the slowest inputs for the reference).
#   poison: n - 1 different weights in lo..hi, and one parcel of target - 1 that nothing can top up
#           (no parcel weighs 1): NO. The symmetric search fails at once; a search that lets any parcel
#           start a truck first builds the other trucks in every order.
#   dups:   a YES case with only a few different weights (lo..hi), so equal weights sit both inside
#           and outside earlier trucks and many packings exist (only the first one is right).
#   trap:   a planted YES case on which greedy packing (heaviest first, each parcel into the first
#           truck with room) fails, so the search has to take parcels out again.
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "rand"
rng = random.Random(seed)
MAXW = 10 ** 6


def composition(total, parts):
    """parts numbers in 1..MAXW that add up to total."""
    while True:
        cuts = sorted(rng.sample(range(1, total), parts - 1)) if parts > 1 else []
        pieces = [b - a for a, b in zip([0] + cuts, cuts + [total])]
        if max(pieces) <= MAXW:
            return pieces


def planted():
    sizes = [1] * k
    for _ in range(n - k):
        sizes[rng.randrange(k)] += 1
    low = max(max(sizes), lo)
    high = min(hi, MAXW * min(sizes))
    if low > high:
        low, high = max(sizes), MAXW * min(sizes)
    target = rng.randint(low, high)
    w = []
    for s in sizes:
        w += composition(target, s)
    rng.shuffle(w)
    return w


def packable(w):
    total = sum(w)
    if total % k:
        return False
    target = total // k
    reach = [False] * (1 << n)
    load = [0] * (1 << n)
    reach[0] = True
    for m in range(1 << n):
        if not reach[m]:
            continue
        for i in range(n):
            if not m >> i & 1 and load[m] + w[i] <= target:
                nm = m | 1 << i
                reach[nm] = True
                load[nm] = (load[m] + w[i]) % target
    return reach[-1]


def greedy_fits(w):
    loads = [0] * k
    target = sum(w) // k
    for x in sorted(w, reverse=True):
        for t in range(k):
            if loads[t] + x <= target:
                loads[t] += x
                break
        else:
            return False
    return True


if mode == "dups":
    assert n <= 16
    while True:
        pool = rng.sample(range(lo, hi + 1), 4)
        w = [rng.choice(pool) for _ in range(n)]
        if packable(w):
            break
elif mode == "trap":
    assert n >= k
    w = planted()
    while greedy_fits(w):
        w = planted()
elif mode in ("plant", "nodiv"):
    assert n >= k
    w = planted()
    if mode == "nodiv":
        r = rng.randint(1, k - 1)
        i = min(range(n), key=lambda q: w[q])
        w[i] += r
elif mode == "mult":
    g = min(d for d in range(2, k + 1) if k % d == 0)
    while True:
        w = [g * rng.randint((lo + g - 1) // g, hi // g) for _ in range(n)]
        total = sum(w)
        if total % k == 0 and (total // k) % g != 0 and max(w) <= total // k:
            break
elif mode == "poison":
    while True:
        pool = rng.sample(range(lo, hi + 1), n - 1)
        s = sum(pool)
        if (s - 1) % (k - 1) != 0:
            continue
        target = (s - 1) // (k - 1)
        if max(pool) <= target - 1 <= MAXW and min(pool) >= 2:
            w = pool + [target - 1]
            rng.shuffle(w)
            break
else:
    w = [rng.randint(lo, hi) for _ in range(n)]
    if mode == "rand":
        r = sum(w) % k
        if r:
            i = rng.randrange(n)
            if w[i] + (k - r) <= MAXW:
                w[i] += k - r
            elif w[i] - r >= 1:
                w[i] -= r
assert all(1 <= x <= MAXW for x in w)
print(n, k)
print(" ".join(map(str, w)))
