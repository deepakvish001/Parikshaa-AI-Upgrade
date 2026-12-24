import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    g = data[2:]
    water = [(i, j) for i in range(r) for j in range(c) if g[i][j] == "W"]
    gap = [[min(abs(i - a) + abs(j - b) for a, b in water) for j in range(c)] for i in range(r)]
    for k in range(r + c, 0, -1):
        if gap[0][0] < k:
            continue
        seen = {(0, 0): 0}
        todo = [(0, 0)]
        for a, b in todo:
            for x, y in ((a + 1, b), (a - 1, b), (a, b + 1), (a, b - 1)):
                if 0 <= x < r and 0 <= y < c and gap[x][y] >= k and (x, y) not in seen:
                    seen[(x, y)] = seen[(a, b)] + 1
                    todo.append((x, y))
        if (r - 1, c - 1) in seen:
            print(k, seen[(r - 1, c - 1)])
            return
    print(-1, -1)


main()
