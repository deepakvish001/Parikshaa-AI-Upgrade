import sys


def turn_lanes(yard, k):
    # Move every ring lane and return the grid.
    r, c = len(yard), len(yard[0])
    for t in range(min(r, c) // 2):
        bot, right = r - 1 - t, c - 1 - t
        cells = [(t, j) for j in range(t, right)]
        cells += [(i, right) for i in range(t, bot)]
        cells += [(bot, j) for j in range(right, t, -1)]
        cells += [(i, t) for i in range(bot, t, -1)]
        size = len(cells)
        s = k % size if t % 2 == 0 else -k % size  # viz: turn
        values = [yard[i][j] for i, j in cells]  # viz: read
        for p in range(size):
            i, j = cells[(p + s) % size]
            yard[i][j] = values[p]
    half = min(r, c) // 2
    if min(r, c) % 2 == 1 and r <= c:
        row = yard[half][half:c - half]
        s = k % len(row) if half % 2 == 0 else -k % len(row)
        yard[half][half:c - half] = row[len(row) - s:] + row[:len(row) - s]
    return yard


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c, k = data[:3]
    yard = [data[3 + i * c:3 + (i + 1) * c] for i in range(r)]
    for row in turn_lanes(yard, k):
        print(*row)


main()
