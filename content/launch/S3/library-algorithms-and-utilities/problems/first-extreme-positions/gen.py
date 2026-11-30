# Args: seed n q mode. Prints one test: n daily profits, then q questions "l r" (1 <= l <= r <= n).
# Modes:
#   random - profits anywhere in -10^9..10^9, random questions
#   small  - profits -3..3 (many ties for both the lowest and the highest)
#   dup    - only 2 different profits
#   flat   - every profit equal: the first lowest is l, the last highest is r
#   rising - profits never fall, so the highest sits at the right end of many questions
#   ends   - random profits, but each question ends where the lowest or the highest of the day range sits
#   wide   - every question is 1 n (the longest ranges)
#   single - every question has l = r
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
M = 10**9
if mode == "small":
    a = [rng.randint(-3, 3) for _ in range(n)]
elif mode == "dup":
    x, y = rng.sample(range(-M, M + 1), 2)
    a = [rng.choice((x, y)) for _ in range(n)]
elif mode == "flat":
    a = [rng.randint(-M, M)] * n
elif mode == "rising":
    a = sorted(rng.randint(-M, M) for _ in range(n))
    for i in range(1, n):
        if rng.random() < 0.3:
            a[i] = a[i - 1]
else:
    a = [rng.randint(-M, M) for _ in range(n)]
lines = []
for _ in range(q):
    if mode == "wide":
        l, r = 1, n
    elif mode == "single":
        l = r = rng.randint(1, n)
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
        if mode == "ends" and l < r:
            seg = a[l - 1:r]
            target = rng.choice((min(seg), max(seg)))
            r = l + max(k for k, v in enumerate(seg) if v == target)
    lines.append(f"{l} {r}")
print(n, q)
print(" ".join(map(str, a)))
print("\n".join(lines))
