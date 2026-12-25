import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    board = [0] + list(range(1, n + 1))
    for i in range(q):
        t, x = data[2 + 2 * i], data[3 + 2 * i]
        if t == 1:
            board[board.index(x, 1)] = 0
        else:
            h = 1
            while board[h] != 0:
                h += 1
            board[h] = x
            print(h)
    print(sum(1 for h in range(1, n + 1) if board[h] != 0 and board[h] != h))


main()
