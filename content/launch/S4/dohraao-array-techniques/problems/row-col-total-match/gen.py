# Args: seed n m maxv mode. Prints one test: "n m", then n lines of m integers (the grid).
# Size note: the statement allows n * m up to 2 * 10^5 and |a[i][j]| up to 10^9, but 2 * 10^5 values
# of 11 bytes would pass the 900 KB test cap. So the tests with n * m near 2 * 10^5 use maxv <= 9
# (at most 3 bytes per value), and the tests with values up to 10^9 keep n * m <= 6 * 10^4.
# Modes:
#   random - every value uniform in -maxv..maxv
#   zero   - every value is 0 (every row and column totals 0: the answer is n * m)
#   same   - every value is maxv (rows total m * maxv, columns n * maxv)
#   cyclic - needs n = m: row i is a fixed random list shifted by i, so every row and every
#            column has the same total and the answer is n * m
#   pos    - every value in 1..maxv
#   wrap   - needs n = 1 or m = 1: big values (5 * 10^8 .. 10^9) and one value chosen so that
#            the line total differs from one of its cells by an exact multiple of 2^32.
#            A 32-bit total then wraps onto that cell and counts a match that is not there.
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

if mode == "zero":
    g = [[0] * m for _ in range(n)]
elif mode == "same":
    g = [[maxv] * m for _ in range(n)]
elif mode == "cyclic":
    base = [rng.randint(-maxv, maxv) for _ in range(m)]
    g = [[base[(i + j) % m] for j in range(m)] for i in range(n)]
elif mode == "pos":
    g = [[rng.randint(1, maxv) for _ in range(m)] for _ in range(n)]
elif mode == "wrap":
    length = max(n, m)
    while True:
        v = [rng.randint(500000000, 1000000000) for _ in range(length - 1)]
        s = sum(v)
        done = False
        for c in v:
            r = (c - s) % (1 << 32)
            for x in (r, r - (1 << 32)):
                if -1000000000 <= x <= 1000000000 and s + x != c:
                    v.append(x)
                    done = True
                    break
            if done:
                break
        if done:
            break
    rng.shuffle(v)
    g = [v] if n == 1 else [[x] for x in v]
else:
    g = [[rng.randint(-maxv, maxv) for _ in range(m)] for _ in range(n)]
out = [f"{n} {m}"]
for r in g:
    out.append(" ".join(map(str, r)))
print("\n".join(out))
