# Args: seed n m mode. Prints one test: "n m", then n rows of m token numbers.
# Size: n * m <= 2 * 10^5 tokens of 1 or 2 digits, at most 3 bytes each: about 600 KB in and
# about 600 KB out (the same tokens, plus n + m - 1 line breaks).
# Modes:
#   random - every token uniform in 1..99
#   wide   - every token has 2 digits (10..99): the largest input and output
#   rowcol - token = 10 * (row % 9 + 1) + (col % 10): the token shows roughly where it sits
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, mode = int(args[0]), int(args[1]), int(args[2]), args[3]
rng = random.Random(seed)
if mode == "wide":
    g = [[rng.randint(10, 99) for _ in range(m)] for _ in range(n)]
elif mode == "rowcol":
    g = [[10 * (i % 9 + 1) + (j % 10) for j in range(m)] for i in range(n)]
else:
    g = [[rng.randint(1, 99) for _ in range(m)] for _ in range(n)]
print(n, m)
print("\n".join(" ".join(map(str, row)) for row in g))
