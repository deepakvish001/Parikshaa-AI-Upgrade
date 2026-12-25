import sys


def best_paths(n, m, side, below):
    # Return the largest total value of the built pieces.
    if n * m <= 200:
        memo = {}

        def cut(a, b, c, d):
            key = (a, b, c, d)
            if key not in memo:
                best = 0
                for i in range(a, c):
                    best = max(best, sum(below[i][b:d + 1]) + cut(a, b, i, d) + cut(i + 1, b, c, d))
                for j in range(b, d):
                    best = max(best, sum(side[i][j] for i in range(a, c + 1)) + cut(a, b, c, j) + cut(a, j + 1, c, d))
                memo[key] = best
            return memo[key]

        return cut(0, 0, n - 1, m - 1)
    size = 1 << (m - 1)
    no_left = [0] * size
    for mask in range(size):
        for j in range(m - 1):
            if mask >> j & 1:
                no_left[mask] += side[0][j]
    for i in range(1, n):
        left = [x + below[i - 1][0] for x in no_left]
        for j in range(m - 1):
            down, right = side[i][j], below[i - 1][j + 1]  # viz: corner
            bit = 1 << j
            both = down + right
            for base in range(0, size, 2 * bit):
                for a in range(base, base + bit):
                    b = a + bit
                    y = no_left[b]
                    p = left[a]
                    q = left[b]
                    if y < q:
                        y = q
                    no_left[b] = y + down
                    left[b] = (y if y > p else p) + both
                    left[a] = (p if p > q else q) + right
        no_left = list(map(max, no_left, left))
    return max(no_left)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    at = 2
    side = []
    for _ in range(n):
        side.append(data[at:at + m - 1])
        at += m - 1
    below = []
    for _ in range(n - 1):
        below.append(data[at:at + m])
        at += m
    print(best_paths(n, m, side, below))


main()
