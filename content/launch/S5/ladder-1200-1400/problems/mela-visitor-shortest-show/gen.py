# Args: seed n q maxv mode. Prints one test.
# Modes: random (shows of any length in 1..maxv), short (most shows are short, so many visitors find
#        nothing), nested (shows nested inside each other like rings: long ones start early and end
#        late), edges (visitors arrive exactly at the first or last minute of shows), long (a few very
#        long shows over everything, plus short ones). With a large maxv (10^9) the nested, long and
#        edges modes also defeat any array indexed by the minute.
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
shows = []
for i in range(n):
    if mode == "short":
        l = rng.randint(1, maxv)
        r = min(maxv, l + rng.randint(0, 3))
    elif mode == "nested":
        c = maxv // 2
        h = rng.randint(0, c - 1)
        l, r = max(1, c - h - rng.randint(0, 2)), min(maxv, c + h + rng.randint(0, 2))
    elif mode == "long" and i < max(1, n // 50):
        l, r = rng.randint(1, max(1, maxv // 10)), rng.randint(maxv - maxv // 10, maxv)
    else:
        a, b = rng.randint(1, maxv), rng.randint(1, maxv)
        l, r = min(a, b), max(a, b)
        if mode == "long":
            r = min(maxv, l + rng.randint(0, 20))
    shows.append((l, r))
times = []
for _ in range(q):
    if mode == "edges" and shows:
        l, r = shows[rng.randrange(n)]
        times.append(rng.choice([l, r, l - 1 if l > 1 else l, r + 1 if r < maxv else r]))
    else:
        times.append(rng.randint(1, maxv))
print(n, q)
print("\n".join(f"{l} {r}" for l, r in shows))
print(" ".join(map(str, times)))
