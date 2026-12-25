# Args: seed t n maxh [mode]. Prints one test: t lines of students, each line of length n (1 <= h <= maxh).
# mode: random (default), inc (never anyone out), dec (one round), ramp (one tall student, then a rising run:
#       one student out per round, about n rounds), ties (heights from 1..3, many equal neighbours),
#       saw (falling teeth), teeth (tall, then many rising runs of different lengths: the
#       answer is the longest wait, not the number or sum of those who leave), plateau (tall, then long runs of equal heights), mixed (random lengths 1..n per line).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n, maxh = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def one(m):
    if mode == "inc":
        h = sorted(rng.randint(1, maxh) for _ in range(m))
    elif mode == "dec":
        h = sorted((rng.randint(1, maxh) for _ in range(m)), reverse=True)
    elif mode == "ramp":
        low = max(1, maxh - m)
        h = [maxh] + [min(maxh - 1, low + j) if maxh > 1 else 1 for j in range(m - 1)]
    elif mode == "ties":
        h = [rng.randint(1, min(3, maxh)) for _ in range(m)]
    elif mode == "saw":
        h = []
        while len(h) < m:
            top = rng.randint(1, maxh)
            k = rng.randint(1, 6)
            h += [max(1, top - j * rng.randint(0, 3)) for j in range(k)]
        h = h[:m]
    elif mode == "teeth":
        h = [maxh]
        while len(h) < m:
            k = rng.randint(2, 2000)
            h += list(range(1, min(k, maxh - 1) + 1))
        h = h[:m]
    elif mode == "plateau":
        h = [maxh]
        while len(h) < m:
            v = rng.randint(1, max(1, maxh - 1))
            h += [v] * rng.randint(1, 50)
        h = h[:m]
    else:
        h = [rng.randint(1, maxh) for _ in range(m)]
    return h


lines = [str(t)]
for _ in range(t):
    m = rng.randint(1, n) if mode == "mixed" else n
    h = one(m)
    lines.append(str(len(h)))
    lines.append(" ".join(map(str, h)))
print("\n".join(lines))
