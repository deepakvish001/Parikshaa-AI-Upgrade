# Args: seed n q maxv mode. Prints one test: "n q", the n heights h[1..n], then q lines "l r".
# Height modes:
#   random - every height uniform in 0..maxv
#   zigzag - heights 0, maxv, 0, maxv, ...: every gap is maxv (the largest answers)
#   up     - heights that never go down
#   down   - heights that never go up
#   flat   - every height the same (every answer is 0)
#   small  - heights in 0..10
# Queries: about 1 in 8 has l = r, about 1 in 8 touches step n, the rest are random; l and r are
# in random order, so about half of the queries walk down (l > r).
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

if mode == "zigzag":
    h = [0 if i % 2 == 0 else maxv for i in range(n)]
elif mode == "up":
    h = sorted(rng.randint(0, maxv) for _ in range(n))
elif mode == "down":
    h = sorted((rng.randint(0, maxv) for _ in range(n)), reverse=True)
elif mode == "flat":
    v = rng.randint(0, maxv)
    h = [v] * n
elif mode == "small":
    h = [rng.randint(0, 10) for _ in range(n)]
else:
    h = [rng.randint(0, maxv) for _ in range(n)]
lines = [f"{n} {q}", " ".join(map(str, h))]
for _ in range(q):
    x = rng.random()
    if x < 0.125:
        l = r = rng.randint(1, n)
    elif x < 0.25:
        l, r = rng.randint(1, n), n
    else:
        l, r = rng.randint(1, n), rng.randint(1, n)
    if rng.random() < 0.5:
        l, r = r, l
    lines.append(f"{l} {r}")
print("\n".join(lines))
