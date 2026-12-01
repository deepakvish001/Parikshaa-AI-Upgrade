# Args: seed n maxv mode. Prints one test: n, then n lines of n colour codes.
# Size note: the statement allows n up to 400 and codes up to 10^9, but 400 * 400 codes of 11 bytes
# would pass the 900 KB test cap. So the tests with n = 400 use maxv <= 9 (2 bytes per code), and
# the tests with codes up to 10^9 use n up to 250.
# Modes:
#   random - every code uniform in 1..maxv (with a small maxv some rows and columns match)
#   types  - every row gets a type out of k; the code at (r, c) is f(type r, type c) for a random
#            symmetric table f, so a row and a column match when their types are equal and many
#            rows repeat: the answer is the sum of (rows of each type)^2
#   near   - like types, then a few random cells change, so some matches break
#   same   - every code equal: every row matches every column, the answer is n * n
#   glue   - every code 1, except (row 1, column 1) = 11 and (row n, column 2) = 11: row 1, row n,
#            column 1 and column 2 all glue into n + 1 ones without a separator, but only row 1 and
#            column 1 really match among them
#   digits - codes from {1, 2, 11, 12, 21, 22, 111}, so many rows and columns glue into the same
#            digit string when written without a separator
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def typed(k):
    t = [rng.randrange(k) for _ in range(n)]
    f = [[0] * k for _ in range(k)]
    for i in range(k):
        for j in range(i, k):
            f[i][j] = f[j][i] = rng.randint(1, maxv)
    return [[f[t[r]][t[c]] for c in range(n)] for r in range(n)]


if mode == "types":
    g = typed(rng.randint(1, max(1, min(6, n))))
elif mode == "near":
    g = typed(rng.randint(2, max(2, min(6, n))))
    for _ in range(max(1, n // 4)):
        g[rng.randrange(n)][rng.randrange(n)] = rng.randint(1, maxv)
elif mode == "same":
    v = rng.randint(1, maxv)
    g = [[v] * n for _ in range(n)]
elif mode == "glue":
    g = [[1] * n for _ in range(n)]
    g[0][0] = 11
    g[n - 1][1] = 11
elif mode == "digits":
    pool = [1, 2, 11, 12, 21, 22, 111]
    g = [[rng.choice(pool) for _ in range(n)] for _ in range(n)]
else:
    g = [[rng.randint(1, maxv) for _ in range(n)] for _ in range(n)]
print(n)
for row in g:
    print(" ".join(map(str, row)))
