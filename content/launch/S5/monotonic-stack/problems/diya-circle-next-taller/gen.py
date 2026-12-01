# Args: seed t total maxh [mode]. Prints t circles whose sizes add up to total (at most 100000);
# every circle has at least 1 diya; heights in 1..maxh.
# Modes:
#   random   heights uniform in 1..maxh (default)
#   equal    heights from only 3 values: many equal neighbours
#   desc     a falling row: almost every answer goes across the start
#   rotated  a rising row, rotated: the tallest diya is in the middle
#   onetall  one tallest diya, the rest low and random: the tallest gets -1
#   plateau  a few tallest diyas of the same height, the rest random: all of them get -1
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


def circle(n):
    if mode == "equal":
        vals = rng.sample(range(1, maxh + 1), min(3, maxh))
        return [rng.choice(vals) for _ in range(n)]
    if mode == "desc":
        h = sorted((rng.randint(1, maxh) for _ in range(n)), reverse=True)
        return h
    if mode == "rotated":
        h = sorted(rng.randint(1, maxh) for _ in range(n))
        r = rng.randrange(n)
        return h[r:] + h[:r]
    if mode == "onetall":
        h = [rng.randint(1, max(1, maxh // 2)) for _ in range(n)]
        h[rng.randrange(n)] = maxh
        return h
    if mode == "plateau":
        h = [rng.randint(1, maxh - 1) if maxh > 1 else 1 for _ in range(n)]
        for _ in range(min(n, 3)):
            h[rng.randrange(n)] = maxh
        return h
    return [rng.randint(1, maxh) for _ in range(n)]


lines = [str(t)]
for n in sizes:
    lines.append(str(n))
    lines.append(" ".join(map(str, circle(n))))
print("\n".join(lines))
