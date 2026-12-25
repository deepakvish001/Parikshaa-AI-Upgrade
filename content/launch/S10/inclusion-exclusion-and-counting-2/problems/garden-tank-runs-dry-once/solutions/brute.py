import sys


def solve(h, p, q):
    ways = {}
    for i in range(p + 1):
        for j in range(q + 1):
            level = h + i - j
            if level < 0:
                continue
            here = [0, 0]
            if i == 0 and j == 0:
                here[1 if level == 0 else 0] = 1
            for previous in ((i - 1, j), (i, j - 1)):
                if previous in ways:
                    for seen in (0, 1):
                        here[1 if seen or level == 0 else 0] += ways[previous][seen]
            ways[(i, j)] = here
    return ways.get((p, q), [0, 0])[1] % 1000000007


def main():
    data = list(map(int, sys.stdin.read().split()))
    for d in range(data[0]):
        print(solve(*data[1 + 3 * d:4 + 3 * d]))


main()
