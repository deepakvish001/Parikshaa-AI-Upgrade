import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    rows = data[2:2 + n]
    done = set()
    patches = []
    for r in range(n):
        for c in range(m):
            if rows[r][c] == "L" and (r, c) not in done:
                patch = []
                todo = [(r, c)]
                done.add((r, c))
                while todo:
                    x, y = todo.pop()
                    patch.append((x, y))
                    for a, b in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                        if 0 <= a < n and 0 <= b < m and rows[a][b] == "L" and (a, b) not in done:
                            done.add((a, b))
                            todo.append((a, b))
                patches.append(patch)
    first, second = patches
    best = n + m
    for x, y in first:
        for a, b in second:
            gap = abs(x - a) + abs(y - b) - 1
            if gap < best:
                best = gap
    print(best)


main()
