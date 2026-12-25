import sys


def four_way(rows):
    # rows is a list of strings of 0 and 1. Return the lines of the tree, root level first.
    layers = [[list(row) for row in rows]]
    side = len(rows)
    while side > 1:
        side //= 2
        below = layers[-1]
        above = [["*"] * side for _ in range(side)]
        for i in range(side):
            for j in range(side):
                a = below[2 * i][2 * j]
                if a == below[2 * i][2 * j + 1] == below[2 * i + 1][2 * j] == below[2 * i + 1][2 * j + 1]:
                    above[i][j] = a
        layers.append(above)
    lines = []
    nodes = [(0, 0)]
    depth = len(layers) - 1
    while nodes:
        line = []
        later = []
        for i, j in nodes:
            v = layers[depth][i][j]
            line.append(v)  # viz: node
            if v == "*":
                later += [(2 * i, 2 * j), (2 * i + 1, 2 * j), (2 * i, 2 * j + 1), (2 * i + 1, 2 * j + 1)]
        lines.append("".join(line))
        nodes = later
        depth -= 1
    return lines


def main():
    data = sys.stdin.read().split()
    print("\n".join(four_way(data[1:])))


main()
