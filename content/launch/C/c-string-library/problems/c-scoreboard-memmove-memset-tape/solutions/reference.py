import sys
from array import array


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    board = array("i", map(int, data[2:2 + n]))
    at = 2 + n
    for _ in range(q):
        op = data[at]
        if op == "P":
            print(board[int(data[at + 1])])
            at += 2
            continue
        a, b, c = int(data[at + 1]), int(data[at + 2]), int(data[at + 3])
        at += 4
        if op == "C":
            board[b:b + c] = board[a:a + c]
        elif op == "I":
            k = min(b, n - a)
            board = (board[:a] + array("i", [c]) * k + board[a:])[:n]
        else:
            k = min(b, n - a)
            board = board[:a] + board[a + k:] + array("i", [c]) * k
    print(*board)


main()
