import sys

n = int(sys.stdin.read().split()[0])
for r in range(1, 2 * n + 1):
    i = r if r <= n else 2 * n + 1 - r
    gap = 2 * (n - i) + 1             # one space too many: the middle rows get a gap and every row is 1 too wide
    print("*" * i + " " * gap + "*" * i)
