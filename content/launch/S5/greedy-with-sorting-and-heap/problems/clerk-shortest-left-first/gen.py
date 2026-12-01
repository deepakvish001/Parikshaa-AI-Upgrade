# Args: seed t n maxr maxp [mode]. Prints one test file with t days at the office.
# n = 0 picks a random n in 1..6 per day. Arrivals are in 0..maxr, work in 1..maxp.
# Modes: random (default),
#        longfirst (one long request arrives first, short ones arrive just after it: pausing pays),
#        almostdone (long requests are nearly finished when medium ones arrive: compare work LEFT, not total work),
#        burst (everyone arrives at the same minute: plain shortest first),
#        stagger (arrivals spread out with gaps, many pauses and idle stretches),
#        big (late arrivals and long work: the total passes 2^31).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, maxr, maxp = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)


def clamp(r, p):
    return min(max(r, 0), maxr), min(max(p, 1), maxp)


lines = [str(t)]
for _ in range(t):
    n = n0 if n0 > 0 else rng.randint(1, 6)
    req = []
    if mode == "longfirst":
        while len(req) < n:
            base = rng.randint(0, maxr)
            req.append(clamp(base, rng.randint(maxp // 2, maxp)))
            for j in range(rng.randint(1, 4)):
                if len(req) < n:
                    req.append(clamp(base + 1 + j, rng.randint(1, max(1, maxp // 10))))
    elif mode == "almostdone":
        while len(req) < n:
            base = rng.randint(0, maxr)
            big = rng.randint(max(2, maxp // 2), maxp)
            req.append(clamp(base, big))
            if len(req) < n:
                done = rng.randint(big * 3 // 4, big - 1)
                req.append(clamp(base + done, rng.randint(big - done + 1, big - 1) if big - done + 1 <= big - 1 else big))
    elif mode == "burst":
        r = rng.randint(0, maxr)
        req = [clamp(r, rng.randint(1, maxp)) for _ in range(n)]
    elif mode == "stagger":
        r = rng.randint(0, max(0, maxr // 2))
        for _ in range(n):
            req.append(clamp(r, rng.randint(1, maxp)))
            r += rng.randint(0, max(1, maxp))
            if rng.random() < 0.2:
                r += rng.randint(0, max(1, maxr // max(1, n)))
    elif mode == "big":
        req = [clamp(rng.randint(maxr * 9 // 10, maxr), rng.randint(maxp * 9 // 10, maxp)) for _ in range(n)]
    else:
        req = [clamp(rng.randint(0, maxr), rng.randint(1, maxp)) for _ in range(n)]
    rng.shuffle(req)
    lines.append(str(n))
    for r, p in req:
        lines.append(f"{r} {p}")
print("\n".join(lines))
