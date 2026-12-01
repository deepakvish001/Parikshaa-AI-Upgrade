# Args: seed n k r mode. Prints one test: n, then the n rows of stencil A, then the n rows of picture B.
# Each cell is '.' (empty) about half of the time, otherwise one of the first k letters a, b, c, ...
# Size: n = 500 gives 2 * 500 rows of 501 bytes, about 490 KB, under the 900 KB cap.
# Modes (r is the number of clockwise quarter turns used to build B, 0..3):
#   rot       - B = A turned r quarter turns clockwise (answer r * 90 unless A has a symmetry)
#   sym4      - A looks the same after every quarter turn; B = A turned r times (answer 0)
#   sym2      - A looks the same after a half turn only; B = A turned r times (answer (r % 2) * 90)
#   mirror    - B = A with every row reversed (a mirror image, usually -1)
#   transpose - B = A flipped on its main diagonal (usually -1)
#   onecell   - B = A turned r times, then 1 cell changed (usually -1)
#   dot       - A is empty except 1 coloured cell; B = A turned r times
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, r = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "rot"
rng = random.Random(seed)
letters = "abcdefghijklmnopqrstuvwxyz"[:k]


def cell():
    return "." if rng.random() < 0.5 else rng.choice(letters)


def turn(g):
    m = len(g)
    return [[g[m - 1 - j][i] for j in range(m)] for i in range(m)]


def turned(g, times):
    for _ in range(times):
        g = turn(g)
    return g


if mode in ("sym4", "sym2"):
    base = [[cell() for _ in range(n)] for _ in range(n)]
    a = [[None] * n for _ in range(n)]
    for i in range(n):
        for j in range(n):
            if mode == "sym4":
                orbit = [(i, j), (j, n - 1 - i), (n - 1 - i, n - 1 - j), (n - 1 - j, i)]
            else:
                orbit = [(i, j), (n - 1 - i, n - 1 - j)]
            ci, cj = min(orbit)
            a[i][j] = base[ci][cj]
elif mode == "dot":
    a = [["."] * n for _ in range(n)]
    a[rng.randrange(n)][rng.randrange(n)] = rng.choice(letters)
else:
    a = [[cell() for _ in range(n)] for _ in range(n)]

if mode == "mirror":
    b = [row[::-1] for row in a]
elif mode == "transpose":
    b = [[a[j][i] for j in range(n)] for i in range(n)]
else:
    b = turned(a, r)
    if mode == "onecell":
        i, j = rng.randrange(n), rng.randrange(n)
        b[i][j] = rng.choice([c for c in "." + letters if c != b[i][j]])

out = [str(n)]
out += ["".join(row) for row in a]
out += ["".join(row) for row in b]
print("\n".join(out))
