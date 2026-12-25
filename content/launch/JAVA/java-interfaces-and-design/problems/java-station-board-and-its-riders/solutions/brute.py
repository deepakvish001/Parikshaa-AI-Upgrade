import sys

d = list(map(int, sys.stdin.read().split()))
q = d[1]
board = []
for i in range(q):
    op, x = d[2 + 2 * i], d[3 + 2 * i]
    if op == 1:
        if x in board:
            print("no")
        else:
            board.append(x)
    elif op == 2:
        if x in board:
            board.remove(x)
        else:
            print("no")
    else:
        told = list(board)
        board = [r for r in board if r % 2 == 0]
        print(x, len(board), *(told if told else ["none"]))
