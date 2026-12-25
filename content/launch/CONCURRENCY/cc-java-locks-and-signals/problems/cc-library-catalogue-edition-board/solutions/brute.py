import sys


def main():
    words = iter(sys.stdin.read().split())

    def num():
        return int(next(words))

    board = None
    kept = []
    out = []

    def show(e):
        if e is None:
            return "none"
        s = sum(e[1])
        return "%d %d %d %d" % (e[0], len(e[1]), s, s)

    for _ in range(num()):
        number = num()
        copies = [num() for _ in range(num())]
        k, act = num(), num()
        if act == 2:
            rn = num()
            rc = [num() for _ in range(num())]
            won = board is None or rn > board[0]
            if won:
                board = (rn, rc)
            out.append("rival " + ("true" if won else "false"))
        if act:
            out.append("peek " + show(board))
            kept.append(board)
        won = board is None or number > board[0]
        if won:
            board = (number, copies)
        out.append(("true " if won else "false ") + show(board))
        kept.append(board)
    out.append("kept")
    out.extend(show(e) for e in kept)
    print("\n".join(out))


main()
