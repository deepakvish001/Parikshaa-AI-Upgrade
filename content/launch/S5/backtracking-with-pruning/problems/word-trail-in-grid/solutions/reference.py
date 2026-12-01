import sys

sys.setrecursionlimit(10000)

STEPS = [(-1, 0), (1, 0), (0, -1), (0, 1)]  # up, down, left, right: side neighbours only


def trace_from(grid, word, k, i, j):
    # Off the board, a wrong letter, or a cell already on the trail ('#' matches no letter): no trail here.
    if i < 0 or i >= len(grid) or j < 0 or j >= len(grid[0]) or grid[i][j] != word[k]:
        return False
    # Base case: the last letter matched, so the whole word is traced.
    if k == len(word) - 1:
        return True  # viz: done
    keep = grid[i][j]
    grid[i][j] = "#"  # viz: mark
    ok = False
    for di, dj in STEPS:
        if trace_from(grid, word, k + 1, i + di, j + dj):
            ok = True
            break
    # Unchoose: give the cell its letter back, so later starts and later words see the real grid.
    grid[i][j] = keep  # viz: undo
    return ok


def has_trail(grid, word, have):
    # Prune before searching: if the word needs a letter more times than the grid has it, say no at once.
    for ch in set(word):
        if word.count(ch) > have.get(ch, 0):
            return False
    for i in range(len(grid)):
        for j in range(len(grid[0])):
            if trace_from(grid, word, 0, i, j):
                return True
    return False


def main():
    data = sys.stdin.read().split()
    r, c, q = int(data[0]), int(data[1]), int(data[2])
    grid = [list(data[3 + i]) for i in range(r)]
    have = {}
    for row in grid:
        for ch in row:
            have[ch] = have.get(ch, 0) + 1
    out = []
    for w in data[3 + r:3 + r + q]:
        out.append("YES" if has_trail(grid, w, have) else "NO")
    sys.stdout.write("\n".join(out) + "\n")


main()
