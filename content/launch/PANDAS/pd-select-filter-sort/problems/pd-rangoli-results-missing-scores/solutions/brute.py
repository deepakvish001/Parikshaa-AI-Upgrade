import sys


def before(a, b):
    if (a[1] is None) != (b[1] is None):
        return a[1] is None
    if a[1] is not None and a[1] != b[1]:
        return a[1] > b[1]
    if a[2] != b[2]:
        return a[2] < b[2]
    return a[0] < b[0]


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n = int(data[pos])
        pos += 1
        board = []
        for _ in range(n):
            score = None if data[pos + 1] == "?" else int(data[pos + 1])
            row = (int(data[pos]), score, int(data[pos + 2]))
            pos += 3
            i = 0
            while i < len(board) and before(board[i], row):
                i += 1
            board.insert(i, row)
        print(" ".join("%d:%s" % (r[0], "NaN" if r[1] is None else r[1]) for r in board))


main()
