import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[0], data[1], data[2]
    exits = [[] for _ in range(n + 1)]
    for i in range(m):
        exits[data[3 + 2 * i]].append((i + 1, data[4 + 2 * i]))
    board = [0] * (n + 1)
    door = 1
    seen = {}
    moves = []
    while True:
        state = (door, tuple(board))
        if state in seen:
            break
        seen[state] = len(moves)
        number, to = exits[door][board[door]]
        board[door] = (board[door] + 1) % len(exits[door])
        moves.append(number)
        door = to
    first = seen[state]
    period = len(moves) - first
    out = []
    for t in data[3 + 2 * m:]:
        i = t - 1
        if i >= len(moves):
            i = first + (i - first) % period
        out.append(moves[i])
    print(*out)


main()
