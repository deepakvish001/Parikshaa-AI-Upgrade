# The grid way: every row has exactly n cells. Cell c (from 1 to n) is a space while c <= n - i;
# after that it holds the digit n - c + 1, which runs i, i - 1, ..., 1 to the right edge.
import sys

n = int(sys.stdin.read().split()[0])
for i in range(1, n + 1):
    for c in range(1, n + 1):
        if c <= n - i:
            print(" ", end="")
        else:
            print(n - c + 1, end="")
    print()
