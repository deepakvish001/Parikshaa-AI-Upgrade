import sys


def fewest_moves(grid):
    r, c = len(grid), len(grid[0])
    flat = "".join(grid)
    step = [(-1, 0), (0, 1), (1, 0), (0, -1)]
    moves = [-1] * (4 * r * c)
    queue = []
    start = flat.index("S")

    def go(cell, d, made):
        a, b = cell // c + step[d][0], cell % c + step[d][1]
        if 0 <= a < r and 0 <= b < c and flat[a * c + b] != "#":
            key = (a * c + b) * 4 + d
            if max(moves[key - d: key - d + 4]) < 0:
                moves[key] = made
                queue.append(key)  # viz: push

    for d in range(4):
        go(start, d, 1)
    for key in queue:
        cell, d = key // 4, key % 4
        if flat[cell] == "D":
            return moves[key]
        go(cell, d, moves[key] + 1)
        go(cell, (d + 1) % 4, moves[key] + 1)
    return -1


def main():
    data = sys.stdin.read().split()
    print(fewest_moves(data[2:]))


main()
