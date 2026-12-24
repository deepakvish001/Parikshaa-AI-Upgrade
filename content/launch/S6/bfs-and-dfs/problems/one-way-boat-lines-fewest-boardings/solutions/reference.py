import sys


def fewest_boats(n, lines):
    # lines[i] is the list of islands of line i in sailing order. Return the fewest boardings or -1.
    stops = [[] for _ in range(n + 1)]
    for i, line in enumerate(lines):
        for p, island in enumerate(line):
            stops[island].append((i, p))
    limit = [len(line) for line in lines]
    boards = [-1] * (n + 1)
    boards[1] = 0
    queue = [1]
    for x in queue:
        for i, p in stops[x]:  # viz: board
            for q in range(p + 1, limit[i]):
                y = lines[i][q]
                if boards[y] < 0:
                    boards[y] = boards[x] + 1
                    queue.append(y)
            limit[i] = min(limit[i], p)
    return boards[n]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, count = data[0], data[1]
    at = 2
    lines = []
    for _ in range(count):
        c = data[at]
        lines.append(data[at + 1 : at + 1 + c])
        at += c + 1
    print(fewest_boats(n, lines))


main()
