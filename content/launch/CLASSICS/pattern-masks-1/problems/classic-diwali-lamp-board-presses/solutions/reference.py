import sys


def fewest_presses(grid):
    # grid is a list of r strings of 0 and 1. Return the fewest presses, or -1.
    r, c = len(grid), len(grid[0])
    start = 0
    effect = [0]  # effect[s] = lamps flipped by the set of buttons s
    for cell in range(r * c):
        y, x = divmod(cell, c)
        if grid[y][x] == "1":
            start |= 1 << cell
        flip = 1 << cell
        if y > 0:
            flip |= 1 << (cell - c)
        if y < r - 1:
            flip |= 1 << (cell + c)
        if x > 0:
            flip |= 1 << (cell - 1)
        if x < c - 1:
            flip |= 1 << (cell + 1)
        effect += [e ^ flip for e in effect]  # viz: cell
    best = -1
    for presses, lamps in enumerate(effect):
        if lamps == start:
            used = bin(presses).count("1")
            if best < 0 or used < best:
                best = used
    return best


def main():
    data = sys.stdin.read().split()
    r = int(data[0])
    print(fewest_presses(data[2:2 + r]))


main()
