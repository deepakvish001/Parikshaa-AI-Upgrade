import sys

sys.setrecursionlimit(10000)

grid = []    # grid[r][c]: '+' wall, '-' empty slot cell, or a letter already written
slots = []   # each slot is the list of its cells (r, c), in reading order
words = []
used = []    # used[i] is True when words[i] is already in some slot


def find_slots(rows, cols):
    # A slot is a maximal run of non-wall cells, across or down, of length at least 2.
    found = []
    for r in range(rows):
        c = 0
        while c < cols:
            if grid[r][c] != '+':
                start = c
                while c < cols and grid[r][c] != '+':
                    c += 1
                if c - start >= 2:
                    found.append([(r, x) for x in range(start, c)])
            else:
                c += 1
    for c in range(cols):
        r = 0
        while r < rows:
            if grid[r][c] != '+':
                start = r
                while r < rows and grid[r][c] != '+':
                    r += 1
                if r - start >= 2:
                    found.append([(y, c) for y in range(start, r)])
            else:
                r += 1
    return found


def fill_slots(k):
    # Slots 0 .. k - 1 hold a word each. Put unused words into slots k, k + 1, ...
    # Return True when every slot is filled (the grid is then left filled in).
    if k == len(slots):
        return True  # viz: done
    cells = slots[k]
    for i in range(len(words)):
        word = words[i]
        if used[i] or len(word) != len(cells):
            continue
        # The word fits if every cell is empty or already holds the same letter.
        if any(grid[r][c] != '-' and grid[r][c] != word[j] for j, (r, c) in enumerate(cells)):
            continue
        # Choose: write the letters into the empty cells only, and remember which ones.
        wrote = []
        for j, (r, c) in enumerate(cells):
            if grid[r][c] == '-':
                grid[r][c] = word[j]
                wrote.append((r, c))
        used[i] = True  # viz: place
        if fill_slots(k + 1):
            return True
        # Unchoose: clear only the cells this word wrote; crossing letters stay.
        used[i] = False
        for r, c in wrote:
            grid[r][c] = '-'
    return False


def main():
    global grid, slots, words, used
    data = sys.stdin.read().split()
    pos = 0
    t = int(data[pos]); pos += 1
    out = []
    for _ in range(t):
        rows, cols, k = map(int, data[pos:pos + 3]); pos += 3
        grid = [list(data[pos + r]) for r in range(rows)]; pos += rows
        words = data[pos:pos + k]; pos += k
        used = [False] * k
        slots = find_slots(rows, cols)
        fill_slots(0)
        out.extend("".join(row) for row in grid)
    sys.stdout.write("\n".join(out) + "\n")


main()
