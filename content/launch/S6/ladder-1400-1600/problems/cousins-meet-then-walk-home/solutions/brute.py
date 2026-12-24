import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    k, g = int(data[2]), data[3:]
    best = -1
    for i in range(r):
        for j in range(c):
            if g[i][j] == "#":
                continue
            seen = {(i, j): 0}
            todo = [(i, j)]
            for a, b in todo:
                for x, y in ((a + 1, b), (a - 1, b), (a, b + 1), (a, b - 1)):
                    if 0 <= x < r and 0 <= y < c and g[x][y] != "#" and (x, y) not in seen:
                        seen[(x, y)] = seen[(a, b)] + 1
                        todo.append((x, y))
            found = {g[a][b]: d for (a, b), d in seen.items() if g[a][b] in "ABG"}
            if len(found) == 3:
                total = k * max(found["A"], found["B"]) + found["G"]
                if best < 0 or total < best:
                    best = total
    print(best)


main()
