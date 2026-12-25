import sys


def main():
    it = iter(sys.stdin.read().split())
    board = []
    out = []
    for _ in range(int(next(it))):
        op = next(it)
        if op == "put":
            code, price = next(it), next(it)
            for row in board:
                if row[0] == code:
                    row[1] = price
                    break
            else:
                board.append([code, price])
        elif op == "remove":
            code = next(it)
            kept = [row for row in board if row[0] != code]
            out.append("yes" if len(kept) < len(board) else "no")
            board = kept
        elif op == "top":
            out.append(board[0][0] if board else "-")
        else:
            out.append(" ".join(a + ":" + b for a, b in board) or "-")
    out.append("end")
    print("\n".join(out))


main()
