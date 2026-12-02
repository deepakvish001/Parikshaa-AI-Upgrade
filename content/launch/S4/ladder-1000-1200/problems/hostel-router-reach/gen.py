# Args: seed n m maxv mode. Prints "n m", the n room positions, then the m router positions.
# Size note: the statement allows n, m up to 10^5 and positions from -10^9 to 10^9, but
# 2 * 10^5 values of 12 bytes would pass the 900 KB test cap. So the 1 test with n = m = 10^5
# uses maxv = 99 (at most 4 bytes per value), the tests with maxv = 99999 (up to 7 bytes)
# keep n + m at most 1.2 * 10^5 (or 1.01 * 10^5 values when 1 list is tiny), and the tests
# with positions near 10^9 in size keep n + m at most 7 * 10^4.
# Modes:
#   random - rooms and routers uniform in -maxv..maxv
#   left   - every router at the left end, rooms spread: the nearest router is always before
#   right  - every router at the right end: the nearest router is always after
#   ends   - 2 routers at -maxv and +maxv, rooms in the middle: the gap is about maxv
#   on     - every room sits on a router (answer 0); routers are a random sample of the rooms
#   gapmid - routers on both sides, the worst room is just before the middle of a big gap,
#            so its nearest router is the one before it
#   shuffled - like random, but the routers are listed far from sorted (sorted backwards)
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
R = lambda lo, hi: rng.randint(lo, hi)

if mode == "left":
    b = [R(-maxv, -maxv + 10) for _ in range(m)]
    a = [R(-maxv + 11, maxv) for _ in range(n)]
elif mode == "right":
    b = [R(maxv - 10, maxv) for _ in range(m)]
    a = [R(-maxv, maxv - 11) for _ in range(n)]
elif mode == "ends":
    b = [-maxv, maxv] + [rng.choice((-maxv, maxv)) for _ in range(m - 2)]
    a = [R(-maxv // 10, maxv // 10) for _ in range(n)]
elif mode == "on":
    a = [R(-maxv, maxv) for _ in range(n)]
    b = [rng.choice(a) for _ in range(m)]
    a = [rng.choice(b) for _ in range(n)]
elif mode == "gapmid":
    half = maxv // 2
    b = [R(-maxv, -half) for _ in range(m // 2)] + [R(half, maxv) for _ in range(m - m // 2)]
    lo, hi = max(x for x in b if x <= -half), min(x for x in b if x >= half)
    a = [R(-half // 4, half // 4) for _ in range(n - 1)] + [(lo + hi) // 2 - 1]
    rng.shuffle(a)
elif mode == "shuffled":
    a = [R(-maxv, maxv) for _ in range(n)]
    b = sorted((R(-maxv, maxv) for _ in range(m)), reverse=True)
else:
    a = [R(-maxv, maxv) for _ in range(n)]
    b = [R(-maxv, maxv) for _ in range(m)]
if mode not in ("shuffled", "gapmid"):
    rng.shuffle(b)
print(n, m)
print(" ".join(map(str, a)))
print(" ".join(map(str, b)))
