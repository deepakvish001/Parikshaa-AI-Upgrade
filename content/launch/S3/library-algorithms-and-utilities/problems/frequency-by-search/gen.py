# Args: seed n q mode. Prints one test: n amounts, then q query lines "x y".
# Modes:
#   random  - amounts from a pool of about n/3 values in -2*10^9..2*10^9, shuffled
#   small   - amounts -5..5, queries -6..6 (the brute checks these)
#   few     - only 2 to 6 different amounts, each repeated many times
#   sorted  - like random, but the amounts already come in increasing order
#   extreme - amounts at or next to -2*10^9, 0 and 2*10^9
#   anti    - amounts 0..9 and every query asks about 2 of them
#             (counting with a scan of all n amounts per query is far too slow)
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
M = 2 * 10**9
if mode == "small":
    pool = list(range(-5, 6))
elif mode == "anti":
    pool = list(range(10))
elif mode == "few":
    pool = rng.sample(range(-M, M + 1), rng.randint(2, 6))
elif mode == "extreme":
    pool = [-M, -M + 1, -1, 0, 1, M - 1, M]
else:
    pool = [rng.randint(-M, M) for _ in range(max(1, n // 3))]
a = [rng.choice(pool) for _ in range(n)]
if mode == "sorted":
    a.sort()
else:
    rng.shuffle(a)


def pick():
    if mode == "small":
        return rng.randint(-6, 6)
    if mode == "anti":
        return rng.randint(0, 9)
    r = rng.random()
    if r < 0.7:
        return rng.choice(a)
    if r < 0.85:
        return max(-M, min(M, rng.choice(a) + rng.choice((-1, 1))))
    return rng.choice((-M, M, 0, rng.randint(-M, M)))


lines = [f"{n} {q}", " ".join(map(str, a))]
for _ in range(q):
    x = pick()
    y = x if rng.random() < 0.05 else pick()
    lines.append(f"{x} {y}")
print("\n".join(lines))
