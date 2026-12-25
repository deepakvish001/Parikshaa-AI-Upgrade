import sys


def min_throws(n, board):
    # board[r][c], row 0 is the top. Return the fewest throws, or -1.
    last = n * n
    throws = [-1] * (last + 1)
    throws[1] = 0
    order = [1]
    for square in order:
        for step in range(square + 1, min(square + 6, last) + 1):
            row, col = divmod(step - 1, n)
            if row % 2 == 1:
                col = n - 1 - col
            to, seen = step, set()
            while True:
                r, c = divmod(to - 1, n)
                if r % 2 == 1:
                    c = n - 1 - c
                if board[n - 1 - r][c] == -1 or to in seen:
                    break
                seen.add(to)
                to = board[n - 1 - r][c]
            if throws[to] == -1:
                throws[to] = throws[square] + 1  # viz: reach
                order.append(to)
    return throws[last]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    board = [[int(x) for x in data[1 + r * n:1 + (r + 1) * n]] for r in range(n)]
    print(min_throws(n, board))


main()
