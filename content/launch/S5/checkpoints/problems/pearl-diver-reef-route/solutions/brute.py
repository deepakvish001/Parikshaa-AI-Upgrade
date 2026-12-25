import sys


def main():
    data = sys.stdin.read().split()
    r, c, t = int(data[0]), int(data[1]), int(data[2])
    reef = data[3:]
    value = {(i, j): int(reef[i][j]) for i in range(r) for j in range(c) if reef[i][j] != "#"}
    boat = (r - 1, c - 1)
    layer = {(frozenset([(0, 0)]), (0, 0))}
    best = -1
    for move in range(t + 1):
        following = set()
        for cells, (i, j) in layer:
            if (i, j) == boat:
                best = max(best, sum(value[x] for x in cells))
                continue
            for nxt in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
                if nxt in value and nxt not in cells:
                    following.add((cells | {nxt}, nxt))
        layer = following
    print(best)


main()
