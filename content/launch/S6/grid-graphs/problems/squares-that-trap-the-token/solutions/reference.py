import sys


def trapped_squares(board):
    # board is a list of n strings of . and #. Return the number of trap squares.
    n, m = len(board), len(board[0])
    free = [ch == "." for row in board for ch in row]
    stack = []
    for v in range(n * m):
        r, c = divmod(v, m)
        if free[v] and (r == 0 or r == n - 1 or c == 0 or c == m - 1):
            free[v] = False
            stack.append(v)
    while stack:
        v = stack.pop()  # viz: reach
        r, c = divmod(v, m)
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= a < n and 0 <= b < m and free[a * m + b]:
                free[a * m + b] = False
                stack.append(a * m + b)
    return sum(free)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(trapped_squares(data[2:2 + n]))


main()
