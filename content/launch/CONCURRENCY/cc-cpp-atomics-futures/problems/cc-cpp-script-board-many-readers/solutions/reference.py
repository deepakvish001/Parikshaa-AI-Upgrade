import sys


def main():
    data = sys.stdin.read().split()
    at = 0

    def take():
        nonlocal at
        at += 1
        return data[at - 1]

    n, q = int(take()), int(take())
    board = [int(take()) for _ in range(n)]
    for _ in range(q):
        kind = take()
        if kind == "L":
            k = int(take())
            seen = [board[int(take()) - 1] for _ in range(k)]
            print("look", *seen, "together", k)
        elif kind == "A":
            k, i, v = int(take()), int(take()) - 1, int(take())
            board[i] += k * v
            print("add", board[i])
        else:
            a, b, v = int(take()) - 1, int(take()) - 1, int(take())
            board[a] -= v
            board[b] += v
            print("saw", sum(board), "now", board[a], board[b])


main()
