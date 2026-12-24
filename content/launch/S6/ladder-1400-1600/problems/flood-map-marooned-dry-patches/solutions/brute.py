import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    g = data[2:]
    found = {}
    for i in range(r):
        for j in range(c):
            if g[i][j] != ".":
                continue
            seen = {(i, j)}
            todo = [(i, j)]
            out = False
            while todo:
                a, b = todo.pop()
                if a in (0, r - 1) or b in (0, c - 1):
                    out = True
                for x, y in ((a + 1, b), (a - 1, b), (a, b + 1), (a, b - 1)):
                    if 0 <= x < r and 0 <= y < c and g[x][y] == "." and (x, y) not in seen:
                        seen.add((x, y))
                        todo.append((x, y))
            if not out:
                found[min(seen)] = len(seen)
    print(len(found), max(found.values(), default=0))


main()
