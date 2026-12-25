# Args: seed n c amax mode. Prints one test: n daily levels in 0..amax and the slack c.
# Modes: random (levels uniform),
#        few (levels from a few values, so equal levels and rises of exactly c are common),
#        falling (the river mostly falls: most answers are -1, and a forward scan walks to the end),
#        rising (the river rises by 1 a day, so with a big c the next-higher chain is long and the
#                answer is about c days down it),
#        waves (long slow rises and sharp falls),
#        exact (levels are mostly multiples of c, so rises of exactly c are everywhere),
#        spikes (calm low water with many high spikes: every day has several later danger days,
#        and only the first one counts),
#        stairs (short climbs of small steps inside a slowly rising river: a day popped only
#        because it is within c of the new day loses answers for earlier days).
import random
import sys

args = sys.stdin.readline().split()
seed, n, c, amax = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

if mode == "few":
    vals = sorted(set(rng.randint(0, amax) for _ in range(4)) | {0, min(amax, c)})
    a = [rng.choice(vals) for _ in range(n)]
elif mode == "exact":
    step = max(1, c)
    top = min(8, amax // step)
    a = [step * rng.randint(0, top) + (1 if rng.random() < 0.02 else 0) for _ in range(n)]
    a = [min(amax, x) for x in a]
elif mode == "spikes":
    a = [rng.randint(amax // 2, amax) if rng.random() < 0.05 else rng.randint(0, amax // 10) for _ in range(n)]
elif mode == "stairs":
    a = []
    base = 0
    while len(a) < n:
        cur = base
        for _ in range(rng.randint(2, 12)):
            a.append(min(amax, cur))
            cur += rng.randint(1, max(1, c // 2))
        base = min(max(0, amax - 7 * c), base + rng.randint(0, 2))
    a = a[:n]
elif mode == "falling":
    a = []
    cur = amax
    for _ in range(n):
        a.append(cur)
        cur = max(0, cur - rng.randint(0, 2)) if rng.random() < 0.97 else min(amax, cur + rng.randint(0, c))
elif mode == "rising":
    start = rng.randint(0, max(0, amax - n))
    a = [min(amax, start + i) for i in range(n)]
elif mode == "waves":
    a = []
    cur = rng.randint(0, amax)
    while len(a) < n:
        for _ in range(rng.randint(1, max(1, n // 20))):
            if len(a) == n:
                break
            cur = min(amax, cur + rng.randint(0, 3))
            a.append(cur)
        cur = rng.randint(0, cur)
else:
    a = [rng.randint(0, amax) for _ in range(n)]
print(n, c)
print(" ".join(map(str, a)))
