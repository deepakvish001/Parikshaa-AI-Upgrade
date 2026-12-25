import sys


def main():
    data = sys.stdin.read().split()
    R, C, k = int(data[0]), int(data[1]), int(data[2])
    g = data[3:3 + R]
    rest = data[3 + R:]
    best = {}
    for i in range(k):
        r, c, t = int(rest[3 * i]) - 1, int(rest[3 * i + 1]) - 1, int(rest[3 * i + 2])
        seen = {(r, c): t}
        order = [(r, c)]
        for a, b in order:
            for x, y in ((a + 1, b), (a - 1, b), (a, b + 1), (a, b - 1)):
                if 0 <= x < R and 0 <= y < C and g[x][y] == "." and (x, y) not in seen:
                    seen[(x, y)] = seen[(a, b)] + 1
                    order.append((x, y))
        for cell, when in seen.items():
            if cell not in best or (when, i) < best[cell]:
                best[cell] = (when, i)
    count = [0] * k
    for when, i in best.values():
        count[i] += 1
    print(*count)


main()
