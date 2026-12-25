import sys


def main():
    data = sys.stdin.read().split()
    rows, cols = int(data[0]), int(data[1])
    board = [list(line) for line in data[2:2 + rows]]
    r, c = int(data[2 + rows]), int(data[3 + rows])

    def around(i, j):
        return [(a, b) for a in range(i - 1, i + 2) for b in range(j - 1, j + 2)
                if 0 <= a < rows and 0 <= b < cols and (a, b) != (i, j)]

    def show(i, j):
        near = 0
        for a, b in around(i, j):
            if board[a][b] == "*":
                near += 1
        return str(near)

    if board[r][c] == "*":
        board[r][c] = "X"
    else:
        board[r][c] = show(r, c)
        changed = True
        while changed:
            changed = False
            for i in range(rows):
                for j in range(cols):
                    if board[i][j] != ".":
                        continue
                    for a, b in around(i, j):
                        if board[a][b] == "0":
                            board[i][j] = show(i, j)
                            changed = True
                            break
    for line in board:
        print("".join(line))


main()
