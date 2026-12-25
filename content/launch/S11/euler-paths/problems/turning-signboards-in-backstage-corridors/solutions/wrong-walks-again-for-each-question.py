import sys


def signboard_walk(n, corridors, times):
    # corridors[i] = (u, v) is corridor i + 1. Return the corridor of each move in times.
    m = len(corridors)
    exits = [[] for _ in range(n + 1)]
    head = [0] * (m + 1)
    for i, (u, v) in enumerate(corridors, 1):
        exits[u].append(i)
        head[i] = v
    board = [0] * (n + 1)
    degree = [len(e) for e in exits]
    last = [-1] * (m + 1)
    moves = []
    door, first, step = 1, 0, 0
    while step - first < m:
        at = board[door]
        c = exits[door][at]
        board[door] = at + 1 if at + 1 < degree[door] else 0
        if last[c] >= first:
            first = last[c] + 1
        last[c] = step
        moves.append(c)  # viz: move
        door = head[c]
        step += 1
    out = []
    for t in times:
        turn, here = [0] * (n + 1), 1
        for _ in range(min(t, step)):
            c = exits[here][turn[here]]
            turn[here] = (turn[here] + 1) % degree[here]
            here = head[c]
        i = t - 1
        if i >= step:
            i = first + (i - first) % m
        out.append(moves[i])
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[0], data[1], data[2]
    corridors = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m)]
    print(*signboard_walk(n, corridors, data[3 + 2 * m:]))


main()
