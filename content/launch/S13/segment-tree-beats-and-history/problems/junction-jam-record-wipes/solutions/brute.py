import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k, q = int(data[0]), int(data[1]), int(data[2])
    score = [int(data[3 + i % k]) for i in range(n)]
    board = score[:]
    at = 3 + k
    for _ in range(q):
        kind, l, r = int(data[at]), int(data[at + 1]) - 1, int(data[at + 2])
        at += 3
        if kind == 1:
            v = int(data[at])
            at += 1
            for i in range(l, r):
                score[i] += v
                if score[i] > board[i]:
                    board[i] = score[i]
        elif kind == 2:
            for i in range(l, r):
                board[i] = score[i]
        else:
            top = board[l]
            for i in range(l, r):
                if board[i] > top:
                    top = board[i]
            print(top)


main()
