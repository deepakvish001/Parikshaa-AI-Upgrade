import sys


def main():
    words = sys.stdin.read().split()
    m, n, q = int(words[0]), int(words[1]), int(words[2])
    names = words[3:3 + m]
    pos = 3 + m
    boards = []
    for _ in range(2):
        boards.append([names[int(w) - 1] for w in words[pos:pos + n]])
        pos += n
    for _ in range(q):
        kind = words[pos]
        board = boards[int(words[pos + 1]) - 1]
        if kind == "1":
            x, y = int(words[pos + 2]) - 1, int(words[pos + 3]) - 1
            board[x], board[y] = board[y], board[x]
            pos += 4
        elif kind == "2":
            print(board.count(words[pos + 2]))
            pos += 3
        else:
            print(board[int(words[pos + 2]) - 1])
            pos += 3
    for board in boards:
        print(" ".join(board))


main()
