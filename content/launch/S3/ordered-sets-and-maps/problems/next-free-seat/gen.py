# Args: seed n q mode. Prints one test: n seats, then q wanted seats, each 1..n.
# Modes:
#   random - wanted seats anywhere in 1..n
#   first  - every request wants seat 1 (a walk from s takes about n^2 / 2 steps)
#   right  - wanted seats in the last tenth of the hall, so many requests get NONE
#   up     - wanted seats rise 1, 2, 3, ... (no request has to move)
#   down   - wanted seats fall n, n - 1, ... (no request has to move)
#   block  - wanted seats in a small block, so the requests spill to the right
#   twice  - every seat 1..n is wanted 2 times in a shuffled order
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if mode == "first":
    s = [1] * q
elif mode == "right":
    lo = max(1, n - n // 10)
    s = [rng.randint(lo, n) for _ in range(q)]
elif mode == "up":
    s = [j % n + 1 for j in range(q)]
elif mode == "down":
    s = [n - j % n for j in range(q)]
elif mode == "block":
    c = rng.randint(1, n)
    w = max(1, n // 50)
    s = [rng.randint(max(1, c - w), min(n, c + w)) for _ in range(q)]
elif mode == "twice":
    s = (list(range(1, n + 1)) * 2)[:q]
    while len(s) < q:
        s.append(rng.randint(1, n))
    rng.shuffle(s)
else:
    s = [rng.randint(1, n) for _ in range(q)]
print(n, q)
print(" ".join(map(str, s)))
