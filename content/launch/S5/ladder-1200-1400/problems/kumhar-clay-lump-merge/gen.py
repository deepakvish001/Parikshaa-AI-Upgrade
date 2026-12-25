# Args: seed n mode. Prints one test.
# Modes: random (1..10^6, few equal neighbours), small (1..3: many kneadings), powers (powers of two
#        times a small base: long chains of kneadings), same (all lumps 10^6: everything kneads into
#        powers of two, weights pass 2^31), tailpairs (a long row of small odd lumps with no equal
#        neighbours, then many lumps of 2: the literal rescan is slow), headpairs (many lumps of 2
#        first, then the long odd row: erasing from the middle of a vector is slow), stair (1 1 2 4 8 ...: one lump at the end),
#        backchain (blocks 2^19 2^18 ... 2 1 1: each block folds back into one lump, one kneading at
#        a time, so kneading once or pass by pass fails), triples (runs of three equal lumps: only
#        the left two are kneaded).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
M = 10 ** 6


def distinct_row(k, lo, hi):
    # k values in lo..hi with no two equal neighbours
    out = []
    for _ in range(k):
        v = rng.randint(lo, hi)
        while out and v == out[-1]:
            v = rng.randint(lo, hi)
        out.append(v)
    return out


if mode == "small":
    w = [rng.randint(1, 3) for _ in range(n)]
elif mode == "powers":
    base = rng.choice([1, 3, 5, 7])
    w = [base * (1 << rng.randint(0, 4)) for _ in range(n)]
elif mode == "same":
    w = [M] * n
elif mode == "tailpairs":
    h = n // 2
    w = [2 * v + 1 for v in distinct_row(h, 0, 49)]  # small odd lumps: never equal to a kneaded 2^k
    w += [2] * (n - h)
elif mode == "headpairs":
    h = n // 2
    w = [2] * h + [2 * v + 1 for v in distinct_row(n - h, 0, 49)]
elif mode == "stair":
    w = [1]
    while len(w) < n:
        w.append(1 << (len(w) - 1) if (1 << (len(w) - 1)) <= M else rng.randint(1, M))
    w = w[:n]
elif mode == "backchain":
    block = [1 << b for b in range(19, -1, -1)] + [1]
    w = (block * (n // len(block) + 1))[:n]
elif mode == "triples":
    w = [v for v in distinct_row(n // 3 + 1, 1, 1000) for _ in range(3)][:n]
else:
    w = [rng.randint(1, M) for _ in range(n)]
print(n)
print(" ".join(map(str, w)))
