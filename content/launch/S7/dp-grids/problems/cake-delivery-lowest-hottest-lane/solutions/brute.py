import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    temp = [[int(x) for x in data[2 + i * m:2 + (i + 1) * m]] for i in range(n)]
    best = []
    stack = [(0, 0, temp[0][0])]
    while stack:
        r, c, hot = stack.pop()
        if r == n - 1 and c == m - 1:
            best.append(hot)
        if c < m - 1:
            stack.append((r, c + 1, max(hot, temp[r][c + 1])))
        if r < n - 1:
            stack.append((r + 1, c, max(hot, temp[r + 1][c])))
    print(min(best))


main()
