import sys


def prize_tokens(grid, k):
    # grid is a list of rows. Return the list of picked tokens.
    picked = []
    count = 0
    top, bottom, left, right = 0, len(grid) - 1, 0, len(grid[0]) - 1
    anti = False
    while top <= bottom and left <= right:
        ring = [(top, c) for c in range(left, right + 1)]
        ring += [(r, right) for r in range(top + 1, bottom + 1)]
        if anti and (top == bottom or left == right):
            ring[1:] = ring[:0:-1]
        if top < bottom and left < right:
            ring += [(bottom, c) for c in range(right - 1, left - 1, -1)]
            ring += [(r, left) for r in range(bottom - 1, top, -1)]
            if anti:
                ring[1:] = ring[:0:-1]
        for r, c in ring:
            count += 1
            if count % k == 0:  # viz: walk
                picked.append(grid[r][c])
        top, bottom, left, right = top + 1, bottom - 1, left + 1, right - 1
        anti = not anti
    return picked


def main():
    data = sys.stdin.read().split()
    rows, cols, k = int(data[0]), int(data[1]), int(data[2])
    grid = [[int(x) for x in data[3 + i * cols:3 + (i + 1) * cols]] for i in range(rows)]
    picked = prize_tokens(grid, k)
    print(" ".join(map(str, picked)) if picked else -1)


main()
