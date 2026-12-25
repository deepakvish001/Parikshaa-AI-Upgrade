# Args: seed n vmode k [R]. Prints one test: "n k", then the n readings t[1..n].
# Size note: the stated limits are n <= 2 * 10^5 and |t[i]| <= 5 * 10^4, but 2 * 10^5 readings of
# up to 6 characters would be about 1.4 MB, over the 900 KB input cap. So the tests with n near
# 2 * 10^5 use short readings (0..R with R <= 99, or a walk that stays in 0..R), and the tests with
# readings across the whole range -5 * 10^4..5 * 10^4 (vmode big/extreme) stop at a few thousand minutes.
# vmode (R defaults to 99):
#   rand    - uniform in 0..R
#   walk    - a random walk in 0..R, steps of -2..2, bouncing off the walls (slow drift: long windows)
#   drift   - a slow random walk in 0..R: each minute the reading moves by 1 with probability 1/50
#             (very long steady stretches that still end: the slow walk from every start is ~n^2)
#   const   - every reading R
#   alt     - 0, R, 0, R, ...
#   saw     - 0, 1, ..., R, 0, 1, ..., R, ...
#   steps   - plateaus of 1..50 equal readings at random levels in 0..R (many repeated readings)
#   spike   - readings near R/2 with rare spikes to 0 or R: the 2 ends of a window can be close while a
#             spike inside breaks it
#   big     - uniform in -50000..50000
#   extreme - only -50000 and 50000
#   fall    - readings only go down, evenly from R to 0 (the window must follow its highest reading)
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[3])
vmode = args[2]
R = int(args[4]) if len(args) > 4 else 99
rng = random.Random(seed)
M = 50000

if vmode == "rand":
    t = [rng.randint(0, R) for _ in range(n)]
elif vmode == "walk":
    t, v = [], rng.randint(0, R)
    for _ in range(n):
        v += rng.randint(-2, 2)
        if v < 0:
            v = -v
        if v > R:
            v = 2 * R - v
        t.append(v)
elif vmode == "drift":
    t, v = [], rng.randint(0, R)
    for _ in range(n):
        if rng.random() < 0.02:
            v += rng.choice([-1, 1])
            v = min(R, max(0, v))
        t.append(v)
elif vmode == "const":
    t = [R] * n
elif vmode == "alt":
    t = [0 if i % 2 == 0 else R for i in range(n)]
elif vmode == "saw":
    t = [i % (R + 1) for i in range(n)]
elif vmode == "steps":
    t = []
    while len(t) < n:
        t += [rng.randint(0, R)] * rng.randint(1, 50)
    t = t[:n]
elif vmode == "spike":
    mid = R // 2
    t = []
    for _ in range(n):
        r = rng.random()
        if r < 0.02:
            t.append(rng.choice([0, R]))
        else:
            t.append(mid + rng.randint(-3, 3))
elif vmode == "big":
    t = [rng.randint(-M, M) for _ in range(n)]
elif vmode == "extreme":
    t = [rng.choice([-M, M]) for _ in range(n)]
elif vmode == "fall":
    t = [R - i * (R + 1) // n for i in range(n)]
else:
    raise SystemExit("unknown vmode " + vmode)

sys.stdout.write(f"{n} {k}\n{' '.join(map(str, t))}\n")
