import sys


# Wrong: new row i is old column m - 1 - i read from the top down. That is a turn to the LEFT
# (anticlockwise), not to the right.
def rotate_clockwise(g):
    n = len(g)
    m = len(g[0])
    res = [[0] * n for _ in range(m)]
    for i in range(m):
        for j in range(n):
            res[i][j] = g[j][m - 1 - i]
    return res


data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
g = [[int(x) for x in data[2 + r * m:2 + (r + 1) * m]] for r in range(n)]
print("\n".join(" ".join(map(str, row)) for row in rotate_clockwise(g)))
