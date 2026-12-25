import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    child = ([0] + [int(x) for x in data[1:2 * n + 1:2]], [0] + [int(x) for x in data[2:2 * n + 2:2]])
    best = 0
    for start in range(1, n + 1):
        for first in (0, 1):
            node, side, steps = start, first, 0
            while child[side][node]:
                node = child[side][node]
                side = 1 - side
                steps += 1
            if steps > best:
                best = steps
    print(best)


main()
