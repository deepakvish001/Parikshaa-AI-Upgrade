# Args: seed n [mode]. Prints one test: n packets with numbers in a random order, split into route A and
# route B, each route sorted by time (1..1440 minutes).
# Modes: random (default), ties (only 3 different times, so many equal times across the routes),
#        aempty (all packets on route B), bempty (all on route A), alow (every A is earlier than every B),
#        blow (every B is earlier than every A), late (B starts late, so A is used up early and B is left).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)

if mode == "aempty":
    na = 0
elif mode == "bempty":
    na = n
elif n == 1:
    na = rng.randint(0, 1)
else:
    na = rng.randint(1, n - 1)
nb = n - na
if mode == "ties":
    pool = sorted(rng.sample(range(1, 1441), 3))
    ta = [rng.choice(pool) for _ in range(na)]
    tb = [rng.choice(pool) for _ in range(nb)]
elif mode == "alow":
    ta = [rng.randint(1, 700) for _ in range(na)]
    tb = [rng.randint(701, 1440) for _ in range(nb)]
elif mode == "blow":
    ta = [rng.randint(701, 1440) for _ in range(na)]
    tb = [rng.randint(1, 700) for _ in range(nb)]
elif mode == "late":
    ta = [rng.randint(1, 800) for _ in range(na)]
    tb = [rng.randint(600, 1440) for _ in range(nb)]
else:
    ta = [rng.randint(1, 1440) for _ in range(na)]
    tb = [rng.randint(1, 1440) for _ in range(nb)]
ta.sort()
tb.sort()
ids = list(range(1, n + 1))
rng.shuffle(ids)
ra, rb = ids[:na], ids[na:]
tm = [0] * (n + 1)
nxt = [0] * (n + 1)
for route, times in ((ra, ta), (rb, tb)):
    for k, tid in enumerate(route):
        tm[tid] = times[k]
        nxt[tid] = route[k + 1] if k + 1 < len(route) else 0
print(n)
print(ra[0] if ra else 0, rb[0] if rb else 0)
print(" ".join(map(str, tm[1:])))
print(" ".join(map(str, nxt[1:])))
