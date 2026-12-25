# Args: seed n maxh mode. Prints one test: n and n heights in 1..maxh.
# Modes:
#   random  any heights
#   same    many equal heights (ties everywhere: the leftmost pair must win)
#   wave    heights that go up and down slowly (new neighbours often become the best pair)
#   steps   a slowly rising row (rescanning the row is slow)
#   far     close pairs separated by very different heights
#   nest    pairs must be taken from the middle outwards; each next pair becomes neighbours only
#           after the one inside it has left
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxh = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if mode == "same":
    vals = [rng.randint(1, maxh) for _ in range(2)]
    h = [rng.choice(vals) for _ in range(n)]
elif mode == "wave":
    h, cur = [], rng.randint(1, maxh)
    for _ in range(n):
        cur = min(maxh, max(1, cur + rng.randint(-3, 3)))
        h.append(cur)
elif mode == "steps":
    h = [min(maxh, 1 + i * max(1, maxh // max(1, n)) + rng.randint(0, 1)) for i in range(n)]
elif mode == "nest":
    half = n // 2
    top = maxh // 2
    left, right = [], []
    for t in range(half):
        base = 1 + (t % 2) * top
        left.append(min(maxh, base))
        right.append(min(maxh, base + t))
    h = left[::-1] + right + [maxh] * (n - 2 * half)
elif mode == "far":
    h = []
    for i in range(n):
        base = 1 if (i // 2) % 2 == 0 else maxh - 10
        h.append(min(maxh, base + rng.randint(0, 5)))
else:
    h = [rng.randint(1, maxh) for _ in range(n)]
print(n)
print(" ".join(map(str, h)))
