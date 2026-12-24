import sys


def best(f, i, j):
    if i == len(f) - 1 and j == len(f[0]) - 1:
        return f[i][j]
    ways = []
    if i + 1 < len(f):
        ways.append(best(f, i + 1, j))
    if j + 1 < len(f[0]):
        ways.append(best(f, i, j + 1))
    return f[i][j] + max(ways)


data = list(map(int, sys.stdin.read().split()))
r, c = data[0], data[1]
f = [data[2 + i * c:2 + (i + 1) * c] for i in range(r)]
print(best(f, 0, 0))
