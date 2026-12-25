# Args: seed t givens [mode]. Prints t puzzles, each 6 rows of 6 characters ('.' or 1..6).
# Each puzzle starts from a random full grid. Then cells are emptied in a random order, and a
# cell is only emptied if the puzzle still has exactly one solution (checked by counting
# solutions, stopping at 2). Emptying stops when `givens` digits are left, or when no more
# cell can be emptied (so givens = 0 gives a minimal puzzle).
# Modes: random (default); rowfirst: the cells of the first rows are emptied first, so the top
# of the grid is nearly empty and the bottom is full; boxfirst: the cells of box 0 are emptied
# first; guess: a puzzle is kept only if filling cells that have a single allowed digit does
# not solve it, so the search must guess and take a guess back; mixed: the puzzles of one test
# take turns being a full grid, a grid with one empty cell and a minimal puzzle (catches state
# kept from the puzzle before; givens is ignored).
import random
import sys

sys.setrecursionlimit(10000)
args = sys.stdin.readline().split()
seed, t, givens = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
ALL = 0b1111110


def box_of(r, c):
    return (r // 2) * 2 + c // 3


def count_solutions(g, limit):
    rows = [0] * 6
    cols = [0] * 6
    boxes = [0] * 6
    empty = []
    for r in range(6):
        for c in range(6):
            d = g[r][c]
            if d:
                b = 1 << d
                if rows[r] & b or cols[c] & b or boxes[box_of(r, c)] & b:
                    return 0
                rows[r] |= b
                cols[c] |= b
                boxes[box_of(r, c)] |= b
            else:
                empty.append((r, c))
    found = [0]

    def go(k):
        if found[0] >= limit:
            return
        if k == len(empty):
            found[0] += 1
            return
        best, best_cnt = k, 7
        for i in range(k, len(empty)):
            r, c = empty[i]
            free = ALL & ~(rows[r] | cols[c] | boxes[box_of(r, c)])
            cnt = bin(free).count("1")
            if cnt < best_cnt:
                best, best_cnt = i, cnt
                if cnt <= 1:
                    break
        empty[k], empty[best] = empty[best], empty[k]
        r, c = empty[k]
        bx = box_of(r, c)
        free = ALL & ~(rows[r] | cols[c] | boxes[bx])
        for d in range(1, 7):
            b = 1 << d
            if free & b:
                rows[r] |= b; cols[c] |= b; boxes[bx] |= b
                go(k + 1)
                rows[r] ^= b; cols[c] ^= b; boxes[bx] ^= b
        empty[k], empty[best] = empty[best], empty[k]

    go(0)
    return found[0]


def full_grid():
    g = [[0] * 6 for _ in range(6)]

    def go(i):
        if i == 36:
            return True
        r, c = divmod(i, 6)
        digits = list(range(1, 7))
        rng.shuffle(digits)
        for d in digits:
            if all(g[r][x] != d for x in range(6)) and all(g[y][c] != d for y in range(6)):
                br, bc = r // 2 * 2, c // 3 * 3
                if all(g[y][x] != d for y in range(br, br + 2) for x in range(bc, bc + 3)):
                    g[r][c] = d
                    if go(i + 1):
                        return True
                    g[r][c] = 0
        return False

    go(0)
    return g


def singles_solve(g):
    g = [row[:] for row in g]
    moved = True
    while moved:
        moved = False
        for r in range(6):
            for c in range(6):
                if g[r][c]:
                    continue
                br, bc = r // 2 * 2, c // 3 * 3
                used = set(g[r]) | {g[y][c] for y in range(6)}
                used |= {g[y][x] for y in range(br, br + 2) for x in range(bc, bc + 3)}
                free = [d for d in range(1, 7) if d not in used]
                if len(free) == 1:
                    g[r][c] = free[0]
                    moved = True
    return all(all(row) for row in g)


def puzzle(target):
    g = full_grid()
    cells = [(r, c) for r in range(6) for c in range(6)]
    rng.shuffle(cells)
    if mode == "rowfirst":
        cells.sort(key=lambda p: p[0])
    elif mode == "boxfirst":
        cells.sort(key=lambda p: box_of(*p) != 0)
    left = 36
    for r, c in cells:
        if left <= target:
            break
        d = g[r][c]
        g[r][c] = 0
        if count_solutions(g, 2) == 1:
            left -= 1
        else:
            g[r][c] = d
    return g


out = [str(t)]
for q in range(t):
    target = (36, 35, 0)[q % 3] if mode == "mixed" else givens
    g = puzzle(target)
    while mode == "guess" and singles_solve(g):
        g = puzzle(target)
    for r in range(6):
        out.append("".join(str(d) if d else '.' for d in g[r]))
print("\n".join(out))
