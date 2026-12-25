# Args: seed n q mode tmode. Prints one test: "n q", the n ratings (0..4000), then the q targets
# (1..4000) on 1 line.
# Size note: the stated limits are n, q <= 2 * 10^5, but both at once would be about 2 MB. So the
# largest tests have n = q = 8 * 10^4 (about 800 KB) or n = q = 1.1 * 10^5 with 3-digit ratings, and
# the tests with n or q = 2 * 10^5 keep the other one small.
# mode (the ratings):
#   walk   - start near 1200, each contest moves by -80..+90, kept in 0..4000
#   rise   - mostly up: -30..+60 per contest
#   fall   - mostly down: -60..+30 per contest
#   flat   - every rating the same
#   zigzag - +d, -d, +d, ...: the rating jumps between 2 values
#   rand   - uniform in 0..4000
#   small  - a walk kept in 0..999 (short numbers, for the test with n = 2 * 10^5)
#   band   - a walk kept in 100..999 (3-digit numbers, for the largest timing tests)
#   dip    - a rising walk, then the last tenth drops by 300 to 600 (a late drop below many targets)
#   lastdrop - a rising walk whose very last rating falls to 0..600 (catches a suffix minimum that
#            leaves out the last contest)
# tmode (the targets):
#   rand   - uniform in 1..4000
#   low    - at most the smallest rating (max 1): every answer is 1
#   exact  - a rating that appears in the list (catches > instead of >=)
#   above  - larger than the last rating where possible (answer -1)
#   near   - within 150 of a random rating, clipped to 1..4000
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "walk"
tmode = args[4] if len(args) > 4 else "rand"
rng = random.Random(seed)


def clip(x):
    return max(0, min(4000, x))


def walk(lo, hi, start=1200):
    r, x = [], start
    for _ in range(n):
        x = clip(x + rng.randint(lo, hi))
        r.append(x)
    return r


if mode == "walk":
    r = walk(-80, 90)
elif mode == "rise":
    r = walk(-30, 60, 800)
elif mode == "fall":
    r = walk(-60, 30, 3200)
elif mode == "flat":
    v = rng.randint(0, 4000)
    r = [v] * n
elif mode == "zigzag":
    base = rng.randint(500, 3000)
    d = rng.randint(1, 400)
    r = [base + d if i % 2 == 0 else base for i in range(n)]
elif mode == "rand":
    r = [rng.randint(0, 4000) for _ in range(n)]
elif mode == "small":
    r, x = [], 500
    for _ in range(n):
        x = max(0, min(999, x + rng.randint(-40, 45)))
        r.append(x)
elif mode == "band":
    r, x = [], 550
    for _ in range(n):
        x = max(100, min(999, x + rng.randint(-40, 45)))
        r.append(x)
elif mode == "dip":
    r = walk(-20, 40, 900)
    k = max(1, n // 10)
    drop = rng.randint(300, 600)
    for i in range(n - k, n):
        r[i] = clip(r[i] - drop)
elif mode == "lastdrop":
    r = walk(-20, 40, 900)
    r[-1] = rng.randint(0, 600)
else:
    raise SystemExit("unknown mode " + mode)

lowest = min(r)


def target():
    if tmode == "low":
        return rng.randint(1, max(1, lowest))
    if tmode == "exact":
        return max(1, rng.choice(r))
    if tmode == "above":
        return rng.randint(min(4000, r[-1] + 1), 4000) if r[-1] < 4000 else 4000
    if tmode == "near":
        return max(1, min(4000, rng.choice(r) + rng.randint(-150, 150)))
    return rng.randint(1, 4000)


t = [target() for _ in range(q)]
sys.stdout.write(f"{n} {q}\n" + " ".join(map(str, r)) + "\n" + " ".join(map(str, t)) + "\n")
