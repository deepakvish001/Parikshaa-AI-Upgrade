import sys


def fewest_moves(grid, K):
    R, C = len(grid), len(grid[0])
    W = C + 2
    flat = "#" * W + "".join("#" + row + "#" for row in grid) + "#" * W
    step = [-W, 1, W, -1]
    layers = K + 1
    seen = bytearray(len(flat) * 4 * layers)
    start = flat.index("S")
    frontier = []
    for d in range(4):
        frontier.append((start, d, 0))
    moves = 0
    first = True
    while frontier:
        nxt = []
        for cell, d, used in frontier:
            turns = [(d, used)]
            if not first:
                turns.append(((d + 1) % 4, used))
                if used < K:
                    turns.append(((d + 3) % 4, used + 1))
            for nd, nu in turns:
                to = cell + step[nd]
                if flat[to] == "#":
                    continue
                if flat[to] == "T":
                    return moves + 1
                key = (to * 4 + nd) * layers + nu
                if not seen[key]:
                    seen[key] = 1
                    nxt.append((to, nd, nu))
        frontier, first = nxt, False
        moves += 1  # viz: layer
    return -1


def main():
    data = sys.stdin.read().split()
    print(fewest_moves(data[3:], int(data[2])))


main()
