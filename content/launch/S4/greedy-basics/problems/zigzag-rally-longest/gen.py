# Args: seed n mode [V]. Prints one test: n, then the n checkpoint heights.
# Size note: the stated limits are n <= 2 * 10^5 and 0 <= h[i] <= 9000. A test with 2 * 10^5 heights of 4 digits
# would be about 1 MB, over the 900 KB input cap, so the tests with n near 2 * 10^5 use heights up to V = 999
# (at most 4 bytes each); the tests with 4-digit heights stop at about 1.7 * 10^5 checkpoints.
# mode (the heights, all in 0..V; V defaults to 9000):
#   rand    - uniform in 0..V
#   few     - uniform in 0..2: many flat steps and many turns
#   flat    - runs of equal heights (length 1..6) with a random height per run
#   up      - non-decreasing with flat steps: the answer is 2 (or 1 if it never rises)
#   down    - non-increasing with flat steps
#   zig     - a perfect zigzag (lo, hi, lo, hi, ...): the answer is n
#   same    - every height equal: the answer is 1
#   climb   - long climbs and long descents in small steps (catches keeping the first pick of a climb)
#   plateau - flat tops and flat bottoms between climbs (catches the next-door-only turn test)
#   stairs  - each run rises in a few steps, with an equal step inside (both traps at once)
#   lead    - the first half of the road is flat, then random heights (catches taking the first direction
#             from checkpoints 1 and 2)
import random
import sys

args = sys.stdin.readline().split()
seed, n, mode = int(args[0]), int(args[1]), args[2]
V = int(args[3]) if len(args) > 3 else 9000
rng = random.Random(seed)


def runs(lo_len, hi_len, step_lo, step_hi, flat_prob):
    h = [rng.randint(V // 3, 2 * V // 3)]
    d = rng.choice([1, -1])
    while len(h) < n:
        length = rng.randint(lo_len, hi_len)
        for _ in range(length):
            if len(h) >= n:
                break
            if rng.random() < flat_prob:
                h.append(h[-1])
                continue
            x = h[-1] + d * rng.randint(step_lo, step_hi)
            if x < 0 or x > V:
                d = -d
                x = h[-1] + d * rng.randint(step_lo, step_hi)
                x = max(0, min(V, x))
            h.append(x)
        d = -d
    return h[:n]


if mode == "rand":
    h = [rng.randint(0, V) for _ in range(n)]
elif mode == "few":
    h = [rng.randint(0, 2) for _ in range(n)]
elif mode == "flat":
    h = []
    while len(h) < n:
        h += [rng.randint(0, V)] * rng.randint(1, 6)
    h = h[:n]
elif mode == "up":
    h = sorted(rng.randint(0, V) for _ in range(n))
elif mode == "down":
    h = sorted((rng.randint(0, V) for _ in range(n)), reverse=True)
elif mode == "zig":
    lo, hi = rng.randint(0, V // 2), rng.randint(V // 2 + 1, V)
    first_low = rng.random() < 0.5
    h = [(lo if (i % 2 == 0) == first_low else hi) for i in range(n)]
elif mode == "same":
    h = [rng.randint(0, V)] * n
elif mode == "climb":
    h = runs(3, 12, 1, max(1, V // 50), 0.0)
elif mode == "plateau":
    h = runs(2, 6, 1, max(1, V // 20), 0.0)
    out = []
    for x in h:
        out.append(x)
        if rng.random() < 0.3:
            out.append(x)
    h = out[:n]
elif mode == "stairs":
    h = runs(2, 8, 1, max(1, V // 30), 0.25)
elif mode == "lead":
    x = rng.randint(0, V)
    h = [x] * (n // 2) + [rng.randint(0, V) for _ in range(n - n // 2)]
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n" + " ".join(map(str, h)) + "\n")
