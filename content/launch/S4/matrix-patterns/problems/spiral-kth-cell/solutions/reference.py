import sys


def walk(g, n, m, k):
    # The 4 boundaries of the part of the field that is not visited yet (0-based, inclusive).
    top, bottom, left, right = 0, n - 1, 0, m - 1
    seen = 0  # cells visited so far
    while top <= bottom and left <= right:
        for j in range(left, right + 1):  # top row, left to right
            seen += 1
            if seen == k:
                return g[top][j]  # viz: found
        top += 1  # viz: top
        for i in range(top, bottom + 1):  # right column, top to bottom
            seen += 1
            if seen == k:
                return g[i][right]  # viz: found
        right -= 1  # viz: right
        if top <= bottom:  # a bottom row is still left (not the row we just walked)
            for j in range(right, left - 1, -1):  # bottom row, right to left
                seen += 1
                if seen == k:
                    return g[bottom][j]  # viz: found
            bottom -= 1  # viz: bottom
        if left <= right:  # a left column is still left (not the column we just walked)
            for i in range(bottom, top - 1, -1):  # left column, bottom to top
                seen += 1
                if seen == k:
                    return g[i][left]  # viz: found
            left += 1  # viz: left
    return -1  # the field has fewer than k cells


def main():
    data = sys.stdin.buffer.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    g = [[int(x) for x in data[3 + i * m:3 + (i + 1) * m]] for i in range(n)]
    sys.stdout.write(str(walk(g, n, m, k)) + "\n")


main()
