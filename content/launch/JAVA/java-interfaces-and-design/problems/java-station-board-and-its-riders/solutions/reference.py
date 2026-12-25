import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    next(data)
    q = next(data)
    board = {}
    out = []
    for _ in range(q):
        op = next(data)
        x = next(data)
        if op == 1:
            if x in board:
                out.append("no")
            else:
                board[x] = True
        elif op == 2:
            gone = board.pop(x, False)
            if not gone:
                out.append("no")
        else:
            told = list(board)
            for r in told:
                if r % 2 == 1:
                    del board[r]
            out.append(" ".join(map(str, [x, len(board)] + (told or ["none"]))))
    print("\n".join(out))


main()
