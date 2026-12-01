# Args: seed q mode. Prints one input: the 7 plan values, q, then q lines "l r".
# Modes:
#   small  - up to 8 questions with r <= 60 (the brute checks these by walking day by day)
#   short  - ranges of 1 to 10 days anywhere up to 10^12; no rest days, so day l always counts
#   long   - ranges spanning many weeks, r up to 10^12
#   max    - every plan value 10^5, ranges ending near 10^12: answers near 10^17
#   random - a plan with a few rest days, any ranges
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
R = 10**12
A = 10**5

if mode == "max":
    plan = [A] * 7
elif mode == "short":
    plan = [rng.randint(1, A) for _ in range(7)]
else:
    plan = [0 if rng.random() < 0.3 else rng.randint(1, A) for _ in range(7)]

rows = []
if mode == "small":
    for _ in range(rng.randint(1, 8)):
        l = rng.randint(1, 60)
        rows.append((l, rng.randint(l, 60)))
else:
    for _ in range(q):
        if mode == "short":
            l = rng.randint(1, R - 10)
            r = l + rng.randint(0, 9)
        elif mode == "long":
            l = rng.randint(1, 10**6)
            r = rng.randint(R - 10**6, R)
        elif mode == "max":
            l = rng.randint(1, 10)
            r = R - rng.randint(0, 10)
        else:
            a = int(10 ** rng.uniform(0, 12))
            b = int(10 ** rng.uniform(0, 12))
            l, r = sorted((max(1, min(R, a)), max(1, min(R, b))))
        rows.append((l, r))
print(" ".join(map(str, plan)))
print(len(rows))
print("\n".join(f"{l} {r}" for l, r in rows))
