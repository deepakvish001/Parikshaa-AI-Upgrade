import sys


def spiral_order(g, n, m):
    # Four bounds close in after each side. The last two sides of a ring run only if a row or a column is left.
    order = []
    top, bottom, left, right = 0, n - 1, 0, m - 1
    while top <= bottom and left <= right:
        for c in range(left, right + 1):
            order.append(g[top][c])
        top += 1  # viz: top
        for r in range(top, bottom + 1):
            order.append(g[r][right])
        right -= 1  # viz: right
        if top <= bottom:
            for c in range(right, left - 1, -1):
                order.append(g[bottom][c])
            bottom -= 1  # viz: bottom
        if left <= right:
            for r in range(bottom, top - 1, -1):
                order.append(g[r][left])
            left += 1  # viz: left
    return order


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = []
    pos = 2
    for _ in range(n):
        g.append([int(x) for x in data[pos:pos + m]])
        pos += m
    order = spiral_order(g, n, m)
    sys.stdout.write(" ".join(map(str, order)) + "\n")


main()
