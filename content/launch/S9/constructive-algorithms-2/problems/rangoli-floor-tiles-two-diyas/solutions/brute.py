import sys


def main():
    r, c, r1, c1, r2, c2 = map(int, sys.stdin.read().split())
    board = [[""] * c for _ in range(r)]
    board[r1 - 1][c1 - 1] = board[r2 - 1][c2 - 1] = "*"

    def fill(at):
        while at < r * c and board[at // c][at % c]:
            at += 1
        if at == r * c:
            return True
        i, j = at // c, at % c
        for di, dj, a, b in ((0, 1, "R", "L"), (1, 0, "D", "U")):
            x, y = i + di, j + dj
            if x < r and y < c and not board[x][y]:
                board[i][j], board[x][y] = a, b
                if fill(at + 1):
                    return True
                board[i][j] = board[x][y] = ""
        return False

    if (r * c) % 2 or not fill(0):
        print("NO")
        return
    print("YES")
    for row in board:
        print("".join(row))


main()
