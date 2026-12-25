import sys
from collections import OrderedDict


def main():
    board = OrderedDict()
    ever = {}
    first = []
    for row in sys.stdin.read().splitlines()[1:]:
        w = row.split()
        if w[0] == "post":
            board[w[1]] = w[2]
            if w[1] not in ever:
                ever[w[1]] = True
                if len(first) < 5:
                    first.append(w[1])
        elif w[0] == "drop":
            board.pop(w[1], None)
        elif w[0] == "renew":
            if w[1] in board:
                board.move_to_end(w[1])
        elif w[0] == "price":
            print(board.get(w[1], -1))
        else:
            if w[0] == "record":
                got = first[:int(w[1])]
            else:
                got = []
                for name in board:
                    if len(got) == int(w[1]):
                        break
                    got.append(name + "=" + board[name])
            print(" ".join(got) or "empty")


main()
