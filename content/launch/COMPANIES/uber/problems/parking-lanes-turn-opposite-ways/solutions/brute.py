import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c, k = data[:3]
    g = [data[3 + i * c:3 + (i + 1) * c] for i in range(r)]
    t = 0
    while min(r, c) - 2 * t >= 2:
        top, left, bot, right = t, t, r - 1 - t, c - 1 - t
        cells = []
        i, j = top, left
        while True:
            cells.append((i, j))
            if i == top and j < right:
                j += 1
            elif j == right and i < bot:
                i += 1
            elif i == bot and j > left:
                j -= 1
            else:
                i -= 1
            if (i, j) == (top, left):
                break
        values = [g[i][j] for i, j in cells]
        for _ in range(k % len(cells)):
            if t % 2 == 0:
                values = [values[-1]] + values[:-1]
            else:
                values = values[1:] + [values[0]]
        for (i, j), v in zip(cells, values):
            g[i][j] = v
        t += 1
    for row in g:
        print(*row)


main()
