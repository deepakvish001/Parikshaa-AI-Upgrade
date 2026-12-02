# Args: seed n maxv mode. Prints one test: n, then the n scores.
# Size note: the statement allows n up to 10^5 and scores up to 10^9, but 10^5 scores of
# 10 or 11 bytes would pass the 900 KB test cap. So the tests with n = 10^5 use maxv <= 10^7
# (at most 9 bytes per score), and the tests with scores up to 10^9 use n <= 6 * 10^4.
# Modes:
#   yes     - one core (no factor 2 or 3), each score is core * 2^a * 3^b <= maxv: the answer exists
#   no      - like yes, but 1 score in a random place gets a different core: the answer is -1
#   nolast  - like no, but the odd score is the last one
#   big     - core 1, scores are 2^a or 3^b near maxv: the common score is far above 2^31
#   same    - every score equal: the answer is 0
#   random  - every score uniform in 1..maxv (almost always -1)
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "yes"
rng = random.Random(seed)


def free_core(limit):
    # a random number in 1..limit with no factor 2 or 3 (1 always works)
    for _ in range(50):
        c = rng.randint(1, limit)
        if c % 2 and c % 3:
            return c
    return 1


def score(c):
    a_max = 0
    while c * 2 ** (a_max + 1) <= maxv:
        a_max += 1
    a = rng.randint(0, a_max)
    v = c * 2 ** a
    b_max = 0
    while v * 3 ** (b_max + 1) <= maxv:
        b_max += 1
    return v * 3 ** rng.randint(0, b_max)


if mode == "random":
    x = [rng.randint(1, maxv) for _ in range(n)]
elif mode == "big":
    p2, p3 = 1, 1
    while p2 * 2 <= maxv:
        p2 *= 2
    while p3 * 3 <= maxv:
        p3 *= 3
    x = [p2 if rng.random() < 0.5 else p3 for _ in range(n)]
    x[0], x[-1] = p2, p3
    if n == 1:
        x = [p2]
else:
    small = rng.random() < 0.5
    c = free_core(min(maxv, 50) if small else max(1, maxv // 1000))
    if mode == "same":
        x = [score(c)] * n
    else:
        x = [score(c) for _ in range(n)]
    if mode in ("no", "nolast") and n >= 2:
        d = c
        for _ in range(50):
            d = free_core(min(maxv, 1000))
            if d != c:
                break
        if d == c:
            d = c + 4 if (c + 4) % 3 else c + 2
        pos = n - 1 if mode == "nolast" else rng.randint(0, n - 1)
        v = d
        while v * 2 <= maxv and rng.random() < 0.5:
            v *= 2
        x[pos] = v if v <= maxv else d
print(n)
print(" ".join(map(str, x)))
