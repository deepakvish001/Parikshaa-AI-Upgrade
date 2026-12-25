import sys


def build(row, n, m):
    if len(row) == n:
        return 1
    total = 0
    for colour in range(m):
        if len(row) >= 2 and row[-1] == colour and row[-2] == colour:
            continue
        total += build(row + [colour], n, m)
    return total


n, m = map(int, sys.stdin.read().split())
print(build([], n, m) % 1000000007)
