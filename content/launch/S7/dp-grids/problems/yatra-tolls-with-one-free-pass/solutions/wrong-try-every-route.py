import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    toll = [[int(x) for x in data[2 + i * m:2 + (i + 1) * m]] for i in range(n)]
    best = 10**12
    stack = [(0, 0, toll[0][0], toll[0][0])]
    while stack:
        r, c, total, high = stack.pop()
        if r == n - 1 and c == m - 1:
            best = min(best, total - high)
        for x, y in ((r + 1, c), (r, c + 1)):
            if x < n and y < m:
                stack.append((x, y, total + toll[x][y], max(high, toll[x][y])))
    print(best)


main()
