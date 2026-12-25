# Args: seed t n k maxh energy [mode]. Prints one test file with t treks.
# n = 0 picks a random n in 1..9 per trek; k = -1 picks a random k in 0..3;
# energy = -1 picks a random energy in 0..3 * maxh. Heights are in 0..maxh.
# Modes: random (default),
#        bigfirst (one big climb, then many small ones: paying the big one with energy is wrong),
#        smallfirst (small climbs, then big ones: using the ropes on the first climbs is wrong),
#        saw (heights go 0, maxh, 0, maxh, ...: every other step is a climb of maxh),
#        rise (heights only go up, by random steps),
#        fall (heights only go down: every camp is reachable),
#        exact (random heights; the energy is exactly what is needed to reach some camp after a
#               climb, so it ends at 0 there; the energy argument is ignored).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, k0, maxh, e0 = map(int, args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)

lines = [str(t)]
for _ in range(t):
    n = n0 if n0 > 0 else rng.randint(1, 9)
    k = min(n, k0 if k0 >= 0 else rng.randint(0, 3))
    e = e0 if e0 >= 0 else rng.randint(0, 3 * maxh)
    if mode == "bigfirst":
        h = [0]
        while len(h) < n:
            if rng.random() < 0.15:
                h.append(min(maxh, h[-1] + rng.randint(maxh // 2, maxh)))
            else:
                h.append(min(maxh, h[-1] + rng.randint(0, max(1, maxh // 50))))
            if h[-1] >= maxh and len(h) < n:
                h.append(0)
    elif mode == "smallfirst":
        h = [0]
        while len(h) < n:
            small = len(h) < n // 2
            step = rng.randint(1, max(1, maxh // 50)) if small else rng.randint(maxh // 2, maxh)
            if h[-1] + step > maxh:
                h.append(0)
            else:
                h.append(h[-1] + step)
    elif mode == "saw":
        h = [0 if j % 2 == 0 else maxh for j in range(n)]
    elif mode == "rise":
        h = [0]
        while len(h) < n:
            h.append(min(maxh, h[-1] + rng.randint(0, max(1, 2 * maxh // max(1, n)))))
    elif mode == "fall":
        h = sorted((rng.randint(0, maxh) for _ in range(n)), reverse=True)
    else:
        h = [rng.randint(0, maxh) for _ in range(n)]
    h = h[:n]
    if mode == "exact":
        climbs = [max(0, h[j + 1] - h[j]) for j in range(len(h) - 1)]
        ups = [j for j, d in enumerate(climbs) if d > 0]
        if ups:
            # Aim at the end of a climb in the middle of the trail that the ropes alone cannot cover.
            late = ups[min(len(ups) - 1, k):]
            m = late[rng.randint(len(late) // 4, 3 * len(late) // 4)] + 1
            paid = sorted(climbs[:m], reverse=True)[k:]
            e = sum(paid)
    lines.append(f"{n} {k} {e}")
    lines.append(" ".join(map(str, h)))
print("\n".join(lines))
