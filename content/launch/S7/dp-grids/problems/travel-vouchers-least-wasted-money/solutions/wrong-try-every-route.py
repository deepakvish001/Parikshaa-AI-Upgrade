import sys


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    fee = [[int(x) for x in data[3 + i * m:3 + (i + 1) * m]] for i in range(n)]
    pairs = []
    stack = [(0, 0, fee[0][0])]
    while stack:
        r, c, bill = stack.pop()
        if r == n - 1 and c == m - 1:
            pairs.append((-bill % k, bill))
        if r + 1 < n:
            stack.append((r + 1, c, bill + fee[r + 1][c]))
        if c + 1 < m:
            stack.append((r, c + 1, bill + fee[r][c + 1]))
    print(*min(pairs))


main()
