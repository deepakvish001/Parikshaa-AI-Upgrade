import sys


def main():
    data = iter(sys.stdin.read().split())
    q, k = int(next(data)), int(next(data))
    board = []
    for _ in range(q):
        op = next(data)
        answer = -1
        if op == "pushleft":
            board = [int(next(data))] + board
            if len(board) > k:
                answer = board[-1]
                board = board[:-1]
        elif op == "pushright":
            board = board + [int(next(data))]
            if len(board) > k:
                answer = board[0]
                board = board[1:]
        elif op == "total":
            answer = 0
            for token in board:
                answer += token
        elif board:
            if op == "popleft":
                answer, board = board[0], board[1:]
            else:
                answer, board = board[-1], board[:-1]
        print(answer)


main()
