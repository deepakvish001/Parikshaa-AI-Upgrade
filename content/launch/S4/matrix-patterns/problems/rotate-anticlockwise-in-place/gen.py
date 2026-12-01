# Args: seed n mode [maxc]. Prints one test: n, then n rows of n tile codes.
# Size: n <= 500 and codes 0..99, so at most 250000 values of at most 3 bytes: about 750 KB in
# and the same out, under the 900 KB cap.
# Modes:
#   random - every code uniform in 0..maxc (maxc default 99)
#   rowcol - code = 10 * (row % 10) + (col % 10): every tile shows where it came from
#   symrow - every row is a palindrome (a clockwise turn and an anticlockwise turn differ only
#            by the row order; a flip of each row changes nothing)
#   symmetric - a[i][j] == a[j][i], so the transpose changes nothing
#   few    - codes only 0 and 1
#   wide   - every code has 2 digits (10..99): the largest output
import random
import sys

args = sys.stdin.readline().split()
seed, n, mode = int(args[0]), int(args[1]), args[2]
maxc = int(args[3]) if len(args) > 3 else 99
rng = random.Random(seed)
if mode == "rowcol":
    a = [[10 * (i % 10) + (j % 10) for j in range(n)] for i in range(n)]
elif mode == "symrow":
    a = []
    for _ in range(n):
        half = [rng.randint(0, maxc) for _ in range((n + 1) // 2)]
        a.append(half + half[: n // 2][::-1])
elif mode == "symmetric":
    a = [[0] * n for _ in range(n)]
    for i in range(n):
        for j in range(i, n):
            a[i][j] = a[j][i] = rng.randint(0, maxc)
elif mode == "wide":
    a = [[rng.randint(10, 99) for _ in range(n)] for _ in range(n)]
elif mode == "few":
    a = [[rng.randint(0, 1) for _ in range(n)] for _ in range(n)]
else:
    a = [[rng.randint(0, maxc) for _ in range(n)] for _ in range(n)]
print(n)
print("\n".join(" ".join(map(str, row)) for row in a))
