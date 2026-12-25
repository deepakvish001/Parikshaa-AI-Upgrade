import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    goal = 0
    for i in range(n):
        for j in range(m):
            if data[2 + i][j] == "1":
                goal |= 1 << (i * m + j)
    moves = []
    for rows in range(1, 1 << n):
        for cols in range(1, 1 << m):
            mask = 0
            for i in range(n):
                if rows >> i & 1:
                    mask |= cols << (i * m)
            moves.append((mask, rows, cols))
    parent = {0: None}
    frontier = [0]
    while goal not in parent:
        following = []
        for state in frontier:
            for mask, rows, cols in moves:
                new = state ^ mask
                if new not in parent:
                    parent[new] = (state, rows, cols)
                    following.append(new)
        frontier = following
    passes = []
    state = goal
    while parent[state] is not None:
        state, rows, cols = parent[state]
        first = "".join("1" if rows >> i & 1 else "0" for i in range(n))
        second = "".join("1" if cols >> j & 1 else "0" for j in range(m))
        passes.append(first + " " + second)
    print(len(passes))
    for line_ in passes:
        print(line_)


main()
