import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    up = [0, 0] + [int(x) for x in data[1:n]]
    who = " " + data[n]
    board = [0] + [int(x) for x in data[n + 1:2 * n + 1]]
    kids = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        kids[up[v]].append(v)

    def play(shown):
        value = [0] * (n + 1)
        for v in range(n, 0, -1):
            if who[v] == "M":
                value[v] = shown[v]
            else:
                choices = [value[c] for c in kids[v]]
                value[v] = max(choices) if who[v] == "S" else min(choices)
        return value[1]

    docks = [v for v in range(1, n + 1) if who[v] == "M"]
    best = play(board)
    for i, a in enumerate(docks):
        for b in docks[i + 1:]:
            board[a], board[b] = board[b], board[a]
            best = max(best, play(board))
            board[a], board[b] = board[b], board[a]
    print(best)


main()
