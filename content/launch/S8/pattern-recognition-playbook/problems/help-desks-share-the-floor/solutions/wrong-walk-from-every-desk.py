import sys


def main():
    lines = sys.stdin.read().split("\n")
    r, c = map(int, lines[0].split())
    g = lines[1:r + 1]
    desks = [(i, j) for i in range(r) for j in range(c) if g[i][j] == "D"]
    best = {}
    for number, start in enumerate(desks, 1):
        seen = {start: 0}
        queue = [start]
        for i, j in queue:
            for a, b in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
                if 0 <= a < r and 0 <= b < c and g[a][b] != "#" and (a, b) not in seen:
                    seen[(a, b)] = seen[(i, j)] + 1
                    queue.append((a, b))
        for cell, steps in seen.items():
            if cell not in best or steps < best[cell][0]:
                best[cell] = (steps, number)
    count = [0] * (len(desks) + 1)
    for steps, number in best.values():
        count[number] += 1
    top = max(count)
    print(count.index(top), top)


main()
