# Args: seed n maxv mode. Prints one test: n, then the n daily profits p[1..n].
# Size note: the statement allows n up to 2 * 10^5 and |p[i]| up to 10^9, but 2 * 10^5 values of
# 11 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use maxv = 99 (at most
# 4 bytes per value), and the tests with values up to 10^9 use n up to 6 * 10^4.
# Modes:
#   random - every profit uniform in -maxv..maxv
#   neg    - every profit in -maxv..-1 (the answer is the largest single profit, length 1)
#   pos    - every profit in 1..maxv (the whole list)
#   zero   - every profit is 0 (the answer is 0 and the whole list)
#   tiny   - every profit in -1..1: many blocks tie for the best total
#   zeros  - random profits, then about half of them set to 0 (zeros extend the best block)
#   cancel - pairs x, -x mixed with a few random profits: blocks that add up to 0 sit next to
#            the best block, so a longer block has the same total
#   ties   - copies of one short good block, joined by blocks that cancel to exactly 0
#   max    - every profit is maxv
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

if mode == "neg":
    p = [rng.randint(-maxv, -1) for _ in range(n)]
elif mode == "pos":
    p = [rng.randint(1, maxv) for _ in range(n)]
elif mode == "zero":
    p = [0] * n
elif mode == "tiny":
    p = [rng.randint(-1, 1) for _ in range(n)]
elif mode == "zeros":
    p = [0 if rng.random() < 0.5 else rng.randint(-maxv, maxv) for _ in range(n)]
elif mode == "cancel":
    p = []
    while len(p) < n:
        if rng.random() < 0.2:
            p.append(rng.randint(-maxv, maxv))
        else:
            x = rng.randint(1, maxv)
            p.extend([x, -x] if rng.random() < 0.5 else [-x, x])
    p = p[:n]
elif mode == "ties":
    good = [rng.randint(1, maxv) for _ in range(rng.randint(1, 3))]
    p = []
    while len(p) < n:
        p.extend(good)
        x = rng.randint(1, maxv)
        p.extend(rng.choice([[-x, x], [x, -x], [0], [-x, 0, x]]))
        if rng.random() < 0.3:
            p.append(-maxv)
    p = p[:n]
elif mode == "max":
    p = [maxv] * n
else:
    p = [rng.randint(-maxv, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, p)))
