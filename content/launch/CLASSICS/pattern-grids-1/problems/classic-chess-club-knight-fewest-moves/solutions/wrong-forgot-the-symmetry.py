import sys


def fewest_knight_moves(x, y):
    # Return the fewest knight moves from (0, 0) to (x, y).
    size = max(abs(x), abs(y)) + 5
    moves = [[-1] * size for _ in range(size)]
    moves[2][2] = 0
    queue = [(2, 2)]
    steps = ((2, 1), (1, 2), (2, -1), (-1, 2), (1, -2), (-2, 1), (-1, -2), (-2, -1))
    for i, j in queue:
        if i == x + 2 and j == y + 2:
            break
        for p, q in steps:
            a, b = i + p, j + q
            if 0 <= a < size and 0 <= b < size and moves[a][b] == -1:
                moves[a][b] = moves[i][j] + 1  # viz: reach
                queue.append((a, b))
    return moves[(x + 2) % size][(y + 2) % size]


def main():
    x, y = [int(v) for v in sys.stdin.read().split()]
    print(fewest_knight_moves(x, y))


main()
