# Args: seed n maxv mode. Prints one test: "n", then the n day values a[1..n].
# Modes:
#   random - every value uniform in -maxv..maxv
#   small  - values in -10..10 (many dips that touch 0 exactly)
#   neg    - every value in -maxv..-1 (the lowest point is the last day)
#   pos    - every value in 1..maxv (the answer is 1)
#   dip    - the first half spends (-maxv..-1), the second half earns (1..maxv): the final total looks fine
#   touch  - a random walk that is pulled back to 0 again and again, so the lowest running total is 0
#   early  - one big spend on day 1, then small values: the lowest point is near the start
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

if mode == "small":
    a = [rng.randint(-10, 10) for _ in range(n)]
elif mode == "neg":
    a = [rng.randint(-maxv, -1) for _ in range(n)]
elif mode == "pos":
    a = [rng.randint(1, maxv) for _ in range(n)]
elif mode == "dip":
    h = n // 2
    a = [rng.randint(-maxv, -1) for _ in range(h)] + [rng.randint(1, maxv) for _ in range(n - h)]
elif mode == "touch":
    a, run = [], 0
    for _ in range(n):
        if run > 0 and rng.random() < 0.3:
            v = -run
        else:
            v = rng.randint(0, maxv)
        a.append(v)
        run += v
elif mode == "early":
    a = [-maxv] + [rng.randint(-(maxv // 100 + 1), maxv // 100 + 1) for _ in range(n - 1)]
else:
    a = [rng.randint(-maxv, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
