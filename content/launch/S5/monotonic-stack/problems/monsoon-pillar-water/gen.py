# Args: seed t total maxh [mode]. Prints t rows of pillars whose counts add up to total (at most 100000);
# heights in 0..maxh. Modes:
#   random   uniform heights (default)
#   bowl     tall pillars at both ends, low in the middle: one huge pool (about n * maxh units)
#   asc      heights that never fall: no water
#   desc     heights that never rise: no water
#   steps    terraces of equal heights going up and down: many flat layers and ties
#   spikes   mostly zeros with a few tall pillars: wide pools
#   lowleft  a short left wall, a tall right wall, a deep pool between: the left wall decides
#   highleft the mirror of lowleft: a tall left wall that no later pillar reaches, so the right wall decides
import random
import sys

args = sys.stdin.readline().split()
seed, t, total, maxh = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
total = min(total, 100000)

sizes = [1] * t
for _ in range(total - t):
    sizes[rng.randrange(t)] += 1


def row(n):
    if mode == "bowl":
        h = [rng.randint(0, max(0, maxh // 10)) for _ in range(n)]
        h[0] = maxh
        h[-1] = maxh - rng.randint(0, max(0, maxh // 100))
        return h
    if mode == "asc":
        return sorted(rng.randint(0, maxh) for _ in range(n))
    if mode == "desc":
        return sorted((rng.randint(0, maxh) for _ in range(n)), reverse=True)
    if mode == "steps":
        h, cur = [], rng.randint(0, maxh)
        while len(h) < n:
            h.extend([cur] * min(n - len(h), rng.randint(1, 5)))
            cur = max(0, min(maxh, cur + rng.randint(-3, 3)))
        return h
    if mode == "spikes":
        return [maxh - rng.randint(0, 2) if rng.random() < 0.02 else 0 for _ in range(n)]
    if mode == "lowleft":
        h = [rng.randint(0, max(0, maxh // 20)) for _ in range(n)]
        h[0] = maxh // 2
        h[-1] = maxh
        return h
    if mode == "highleft":
        h = [rng.randint(0, max(0, maxh // 20)) for _ in range(n)]
        h[-1] = maxh // 2
        h[0] = maxh
        return h
    return [rng.randint(0, maxh) for _ in range(n)]


lines = [str(t)]
for n in sizes:
    lines.append(str(n))
    lines.append(" ".join(map(str, row(n))))
print("\n".join(lines))
