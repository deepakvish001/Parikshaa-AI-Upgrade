import sys


r, c, k = map(int, sys.stdin.read().split())
row = ["#"] * c
row[k - 1] = "."
for _ in range(r):
    print("".join(row))
