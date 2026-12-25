import sys


def main():
    sys.setrecursionlimit(10**6)
    n, m, r, c, x = map(int, sys.stdin.read().split())
    turned = n < m
    if turned:
        n, m, r, c = m, n, c, r
    whole = n * m + 1
    board = [[0] * m for _ in range(n)]
    used = [False] * whole
    used[x] = True

    def fits(i, j):
        if i and j and board[i][j] + board[i - 1][j] + board[i][j - 1] + board[i - 1][j - 1] != 2 * whole:
            return False
        if j == m - 1 and 2 * sum(board[i]) != m * whole:
            return False
        return i < n - 1 or 2 * sum(board[k][j] for k in range(n)) == n * whole

    def go(at):
        if at == n * m:
            return True
        i, j = divmod(at, m)
        if (i, j) == (r - 1, c - 1):
            board[i][j] = x
            if fits(i, j) and go(at + 1):
                return True
            board[i][j] = 0
            return False
        for v in range(1, whole):
            if not used[v]:
                used[v] = True
                board[i][j] = v
                if fits(i, j) and go(at + 1):
                    return True
                board[i][j] = 0
                used[v] = False
        return False

    go(0)
    for row in (zip(*board) if turned else board):
        print(*row)


main()
