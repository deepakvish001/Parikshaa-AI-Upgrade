import sys

n = int(sys.stdin.read().split()[0])
for r in range(1, 2 * n):
    i = r if r <= n else 2 * n - r
    print(" " * (n - i) + "*" * (2 * i - 1))   # fills the inside: a solid diamond, not its outline
