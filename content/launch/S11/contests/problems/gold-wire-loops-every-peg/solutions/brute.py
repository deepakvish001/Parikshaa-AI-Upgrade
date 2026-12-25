import sys


def main():
    data = sys.stdin.read().split()
    R, C = int(data[0]), int(data[1])
    board = data[2:2 + R]
    nums = iter(map(int, data[2 + R:]))
    across = [[next(nums) for _ in range(C - 1)] for _ in range(R)]
    down = [[next(nums) for _ in range(C)] for _ in range(R - 1)]
    degree = [[0] * C for _ in range(R)]
    best = None

    def go(cell, total):
        nonlocal best
        if cell == R * C:
            if best is None or total < best:
                best = total
            return
        r, c = divmod(cell, C)
        if board[r][c] == "#":
            go(cell + 1, total)
            return
        need = 2 - degree[r][c]
        ways = []
        if c + 1 < C and board[r][c + 1] == ".":
            ways.append((r, c + 1, across[r][c]))
        if r + 1 < R and board[r + 1][c] == ".":
            ways.append((r + 1, c, down[r][c]))
        for chosen in itertools.combinations(ways, need):
            if all(degree[x][y] < 2 for x, y, _ in chosen):
                for x, y, _ in chosen:
                    degree[x][y] += 1
                go(cell + 1, total + sum(p for _, _, p in chosen))
                for x, y, _ in chosen:
                    degree[x][y] -= 1

    go(0, 0)
    print(-1 if best is None else best)


import itertools
main()
