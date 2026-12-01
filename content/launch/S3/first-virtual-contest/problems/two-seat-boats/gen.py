# Args: seed t mode. Prints one test: t, then for each practice day a line "n S" and a
# line with the n powers.
# Every test file stays under 1 MiB: with many numbers, the powers are kept short.
# Modes:
#   small   - n from 1 to 10, powers from 1 to 20, S from 1 to 40 (the brute checks it)
#   mix     - about 2 * 10^5 rowers in all, split over t days; each day is one of the
#             kinds below, chosen at random
#   trap    - half strong rowers just below S, half weak rowers; every strong + weak pair
#             reaches S, 2 weak never do (pairing neighbours wastes strong rowers)
#   allpair - every power is at least S / 2: everybody can pair (answer n / 2)
#   none    - 2 times the largest power is below S... and no pair at all reaches S
#   tight   - random powers, S near 2 times the median (about half the rowers pair)
#   big     - powers up to 10^9 and S up to 2 * 10^9 (as many as fit in 1 MiB)
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)
LIMIT = 1000000  # bytes for all the numbers of the file


def make(kind, n, vmax):
    if kind == "trap":
        top = vmax
        k = max(1, top // 4)
        s = top
        half = n // 2
        strong = [rng.randint(s - 1 - k + 1, s - 1) if s - 1 - k + 1 >= 1 else s for _ in range(half)]
        weak = [rng.randint(k + 1, min(2 * k, s // 2 - 1)) if min(2 * k, s // 2 - 1) >= k + 1 else 1 for _ in range(n - half)]
        a = strong + weak
        rng.shuffle(a)
        return min(s, 2 * 10 ** 9), a
    if kind == "allpair":
        s = rng.randint(2, 2 * vmax)
        lo = (s + 1) // 2
        return s, [rng.randint(min(lo, vmax), vmax) for _ in range(n)]
    if kind == "none":
        mx = rng.randint(1, vmax)
        s = 2 * mx + rng.randint(1, 5)
        a = [rng.randint(1, mx) for _ in range(n)]
        return s, a
    if kind == "big":
        a = [rng.randint(1, vmax) for _ in range(n)]
        s = rng.choice([2 * 10 ** 9, 10 ** 9, rng.randint(1, 2 * 10 ** 9)])
        return s, a
    # tight
    a = [rng.randint(1, vmax) for _ in range(n)]
    b = sorted(a)
    s = max(1, 2 * b[len(b) // 2] + rng.randint(-3, 3))
    return min(s, 2 * 10 ** 9), a


tests = []
if mode == "small":
    for _ in range(t):
        n = rng.randint(1, 10)
        tests.append((rng.randint(1, 40), [rng.randint(1, 20) for _ in range(n)]))
else:
    each = max(1, 200000 // t)
    if mode == "big":
        each = min(each, 90000)
    digits = min(10, max(1, (LIMIT - 20 * t) // (each * t) - 1))
    vmax = 10 ** 9 if digits >= 10 else 10 ** digits - 1
    for _ in range(t):
        if mode == "mix":
            kind = rng.choice(["trap", "allpair", "none", "tight", "tight"])
            n = rng.randint(1, each)
        else:
            kind = mode
            n = each
        tests.append(make(kind, n, vmax))
lines = [str(t)]
for s, a in tests:
    lines.append(f"{len(a)} {s}")
    lines.append(" ".join(map(str, a)))
print("\n".join(lines))
