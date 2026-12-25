import sys


def min_throws(n, board):
    # board[r][c], row 0 is the top. Return the fewest throws, or -1.
    last = n * n
    square, used, seen = 1, 0, {1}
    while square != last:
        best = -1
        for step in range(square + 1, min(square + 6, last) + 1):
            row, col = divmod(step - 1, n)
            if row % 2 == 1:
                col = n - 1 - col
            jump = board[n - 1 - row][col]
            best = max(best, step if jump == -1 else jump)
        if best in seen:
            return -1
        seen.add(best)
        square, used = best, used + 1
    return used
    throws = [-1] * (last + 1)
    throws[1] = 0
    order = [1]
    for square in order:
        for step in range(square + 1, min(square + 6, last) + 1):
            row, col = divmod(step - 1, n)
            if row % 2 == 1:
                col = n - 1 - col
            jump = board[n - 1 - row][col]
            to = step if jump == -1 else jump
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
