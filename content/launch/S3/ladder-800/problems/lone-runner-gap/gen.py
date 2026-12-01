# Args: seed t mode. Prints one test: t, then for each race a line with n and a line with
# the n finishing times.
# Modes:
#   small   - n from 1 to 8, times from 1 to 6, so equal times are common (the brute checks it)
#   mix     - about 80000 times in all, from 1 to 10^9, with some copies of the best time
#   same    - n >= 2 and every time equal: nobody is left (breaks a check for n = 1 only)
#   one     - every race has n = 1
#   dupmin  - many runners share the best time
#   pair    - n = 2: equal times or 2 different ones
#   maxv    - times close to 1 and to 10^9, so the gap is close to 10^9
# Every mode keeps the input under 1 MiB (at most 80000 times of up to 10 digits).
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)
LIM = 10 ** 9
BUDGET = 80000

races = []
each = max(1, BUDGET // t)
for _ in range(t):
    if mode == "small":
        n = rng.randint(1, 8)
        races.append([rng.randint(1, 6) for _ in range(n)])
    elif mode == "same":
        n = rng.randint(2, max(2, each))
        v = rng.randint(1, LIM)
        races.append([v] * n)
    elif mode == "one":
        races.append([rng.randint(1, LIM)])
    elif mode == "dupmin":
        n = max(2, each)
        b = rng.randint(1, LIM // 2)
        a = [b if rng.random() < 0.5 else rng.randint(b + 1, LIM) for _ in range(n)]
        races.append(a)
    elif mode == "pair":
        b = rng.randint(1, LIM)
        races.append([b, b] if rng.random() < 0.5 else [b, rng.randint(1, LIM)])
    elif mode == "maxv":
        n = max(3, each)
        a = [rng.choice([1, 2, LIM, LIM - 1, rng.randint(1, LIM)]) for _ in range(n)]
        races.append(a)
    else:  # mix
        n = rng.randint(1, each)
        b = rng.randint(1, LIM)
        a = [rng.randint(1, LIM) if rng.random() < 0.9 else b for _ in range(n)]
        races.append(a)
lines = [str(t)]
for a in races:
    lines.append(str(len(a)))
    lines.append(" ".join(map(str, a)))
print("\n".join(lines))
