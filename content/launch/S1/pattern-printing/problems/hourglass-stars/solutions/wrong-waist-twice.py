import sys

data = sys.stdin.read().split()
n = int(data[0])
for i in range(1, n + 1):
    print(" " * (i - 1) + "*" * (2 * (n - i) + 1))
for i in range(1, n + 1):              # starts the bottom half at 1: the single-star waist comes twice
    print(" " * (n - i) + "*" * (2 * i - 1))
