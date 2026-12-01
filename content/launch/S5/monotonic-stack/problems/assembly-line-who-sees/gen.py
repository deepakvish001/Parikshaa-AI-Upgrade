# Args: seed t total maxh [mode]. Prints t lines of students whose sizes add up to total (at most 100000);
# every line has at least 1 student; heights in 1..maxh.
# Modes:
#   random   heights uniform in 1..maxh (default)
#   equal    heights from only 3 values: many equal heights, which hide the ones behind them
#   asc      a rising line: everybody sees only the next student
#   desc     a falling line, with some equal neighbours
#   valley   tall at both ends, short in the middle: the left end sees a lot
#   steps    runs of equal heights going up and down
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


def line(n):
    if mode == "equal":
        vals = rng.sample(range(1, maxh + 1), min(3, maxh))
        return [rng.choice(vals) for _ in range(n)]
    if mode == "asc":
        return sorted(rng.randint(1, maxh) for _ in range(n))
    if mode == "desc":
        return sorted((rng.randint(1, maxh) for _ in range(n)), reverse=True)
    if mode == "valley":
        a = sorted((rng.randint(1, maxh) for _ in range(n // 2)), reverse=True)
        b = sorted(rng.randint(1, maxh) for _ in range(n - n // 2))
        return a + b
    if mode == "steps":
        h, cur = [], rng.randint(1, maxh)
        while len(h) < n:
            h.extend([cur] * min(n - len(h), rng.randint(1, 4)))
            cur = max(1, min(maxh, cur + rng.randint(-3, 3)))
        return h
    return [rng.randint(1, maxh) for _ in range(n)]


lines = [str(t)]
for n in sizes:
    lines.append(str(n))
    lines.append(" ".join(map(str, line(n))))
print("\n".join(lines))
