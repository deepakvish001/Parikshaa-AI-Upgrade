# Args: seed n q shape vmode qmode. Prints one test: "n q", the n board heights h[1..n] (strictly rising to
# the top, then strictly falling), then q asked heights, one per line.
# Size note: the stated limits are n <= 10^5, q <= 2 * 10^5 and heights up to 10^9, but a test at all 3 limits
# at once would be far over the 900 KB input cap. So the tests with n near 10^5 use heights of at most 5 or 6
# digits (vmode short), the tests with q = 2 * 10^5 ask 1-digit heights (qmode low: every height on the path
# is at least 10, so these are all absent), and the tests with 10-digit heights use a smaller n and q.
# shape (where the top is, as a 0-based index p):
#   both - random p; rise - p = n-1 (the path only rises); fall - p = 0 (it only falls)
#   near0 - p = 1; nearend - p = n-2; mid - p = n//2
# vmode (the heights):
#   big   - in 1..10^9
#   short - in 10..99999 (needs n <= about 9 * 10^4)
#   wide  - in 10..999999
#   share - in 10..10^9, and most heights of the falling side are copied from the rising side, so many
#           asked heights are on the path twice
# qmode (the asked heights):
#   mix    - heights from the path, and absent heights between the smallest and the top
#   twice  - heights that are on both sides when there are any, else from the path
#   absent - absent heights between the smallest height and the top
#   low    - 1-digit heights 1..9 (absent: every height is at least 10)
#   near   - a height on the path plus or minus 1 (catches taking the closest board without checking equality)
#   ends   - the top, the first and last height, the smallest height, and their neighbours +-1
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
shape = args[3] if len(args) > 3 else "both"
vmode = args[4] if len(args) > 4 else "big"
qmode = args[5] if len(args) > 5 else "mix"
rng = random.Random(seed)

if shape == "rise":
    p = n - 1
elif shape == "fall":
    p = 0
elif shape == "near0":
    p = min(1, n - 1)
elif shape == "nearend":
    p = max(0, n - 2)
elif shape == "mid":
    p = n // 2
else:
    p = rng.randint(0, n - 1)

lo, hi = {"big": (1, 10**9), "short": (10, 99999), "wide": (10, 999999), "share": (10, 10**9)}[vmode]
L, R = p + 1, n - 1 - p          # lengths of the rising part (with the top) and the falling part
need = max(L, R + 1)
top_min = lo + need - 1
top = rng.randint(top_min, hi) if rng.random() < 0.5 else rng.randint(top_min, min(hi, top_min + 3 * need))
rise = sorted(rng.sample(range(lo, top), L - 1)) + [top]
if vmode == "share" and L > 1:
    pool = rise[:-1]
    k = min(R, len(pool), (R * 4) // 5)
    fall_set = set(rng.sample(pool, k))
    while len(fall_set) < R:
        fall_set.add(rng.randint(lo, top - 1))
    fall = sorted(fall_set, reverse=True)
else:
    fall = sorted(rng.sample(range(lo, top), R), reverse=True)
h = rise + fall

present = set(h)
small = min(h)
twice = sorted(set(rise) & set(fall))


def absent():
    for _ in range(1000):
        x = rng.randint(max(1, small - 2), top)
        if x not in present:
            return x
    return top + 1 if top < 10**9 else max(1, small - 1)


def pick():
    if qmode == "low":
        return rng.randint(1, 9)
    if qmode == "absent":
        return absent()
    if qmode == "twice":
        return rng.choice(twice) if twice and rng.random() < 0.8 else rng.choice(h)
    if qmode == "near":
        return min(10**9, max(1, rng.choice(h) + rng.choice([-1, 1])))
    if qmode == "ends":
        v = rng.choice([top, h[0], h[-1], small])
        return min(10**9, max(1, v + rng.choice([-1, 0, 0, 1])))
    r = rng.random()
    if r < 0.4:
        return rng.choice(h)
    if r < 0.6 and twice:
        return rng.choice(twice)
    return absent()


qs = [pick() for _ in range(q)]
lines = [f"{n} {q}", " ".join(map(str, h))] + [str(x) for x in qs]
sys.stdout.write("\n".join(lines) + "\n")
