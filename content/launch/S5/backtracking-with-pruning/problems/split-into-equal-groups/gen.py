# Args: seed n k lo hi [mode]. Prints one test: n boxes, k groups, weights in 1..10^4.
# Modes:
#   rand (default): weights in lo..hi, then one box is changed a little so that k divides the total
#                   (a narrow lo..hi such as 900..1000 gives near-equal boxes: hard NO cases).
#   raw:   weights in lo..hi as they come (k often does not divide the total).
#   plant: a YES case: k groups with the same total T (lo <= T <= hi when possible), boxes shuffled.
#   nodiv: a planted YES case, then one box gets 1..k-1 more, so k does not divide the total
#          (the trap for a search that forgets the total % k check).
#   onesub: a NO case: k divides the total, no box is heavier than a group, and some boxes add up
#          to exactly one group's total, but there is no full split (finding one group is not enough).
#   greedy: a YES case where "heaviest box into the lightest group" fails.
#   peel:  a YES case where "take the first set of boxes with the target total, remove it, repeat"
#          fails.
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


def subset_sums(w):
    s = [0] * (1 << len(w))
    for m in range(1, len(s)):
        low = m & -m
        s[m] = s[m ^ low] + w[low.bit_length() - 1]
    return s


def has_sum(w, target):
    """True if some boxes add up to exactly target: bit t of sums is set when a total of t can be made."""
    sums = 1
    for x in w:
        sums |= sums << x
    return bool(sums >> target & 1)


def can_split(w, target):
    """True if the boxes can be packed into groups of exactly target (total % target == 0): the heaviest box goes into
    each group with a different room, and a set of rooms that failed once is not tried again."""
    boxes = sorted(w, reverse=True)
    failed = set()

    def pack(i, rooms):
        if i == len(boxes):
            return True
        if (i, rooms) in failed:
            return False
        for r in set(rooms):
            if r >= boxes[i]:
                left = list(rooms)
                left.remove(r)
                left.append(r - boxes[i])
                if pack(i + 1, tuple(sorted(left))):
                    return True
        failed.add((i, rooms))
        return False

    return pack(0, (target,) * k)


def lightest_first_fails(w):
    sums = [0] * k
    for x in sorted(w, reverse=True):
        sums[sums.index(min(sums))] += x
    return max(sums) != min(sums)


def peel_fails(w, target):
    s = subset_sums(w)
    used = 0
    for _ in range(k):
        m = next((m for m in range(1, len(s)) if not m & used and s[m] == target), None)
        if m is None:
            return True
        used |= m
    return False


if mode == "onesub":
    while True:
        w = [rng.randint(lo, hi) for _ in range(n)]
        r = sum(w) % k
        if r:
            w[rng.randrange(n)] += k - r
        target = sum(w) // k
        if max(w) <= min(target, MAXW) and has_sum(w, target) and not can_split(w, target):
            break
elif mode in ("greedy", "peel"):
    while True:
        w = planted()
        if mode == "greedy" and lightest_first_fails(w):
            break
        if mode == "peel" and peel_fails(w, sum(w) // k):
            break
elif mode in ("plant", "nodiv"):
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
