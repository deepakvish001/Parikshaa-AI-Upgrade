# Args: seed n k lo hi [mode]. Prints one test: n boxes, k groups, weights in 1..10^4.
# Modes:
#   rand (default): weights in lo..hi, then one box is changed a little so that k divides the total
#                   (a narrow lo..hi such as 900..1000 gives near-equal boxes: hard NO cases).
#   raw:   weights in lo..hi as they come (k often does not divide the total).
#   plant: a YES case: k groups with the same total T (lo <= T <= hi when possible), boxes shuffled.
#   nodiv: a planted YES case, then one box gets 1..k-1 more, so k does not divide the total
#          (the trap for a search that forgets the total % k check).
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "rand"
rng = random.Random(seed)
MAXW = 10000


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


if mode in ("plant", "nodiv"):
    assert n >= k
    w = planted()
    if mode == "nodiv":
        r = rng.randint(1, k - 1)
        i = min(range(n), key=lambda q: w[q])
        w[i] += r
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
            else:
                w[i] = 1 if (sum(w) - w[i] + 1) % k == 0 else w[i]
assert all(1 <= x <= MAXW for x in w)
print(n, k)
print(" ".join(map(str, w)))
