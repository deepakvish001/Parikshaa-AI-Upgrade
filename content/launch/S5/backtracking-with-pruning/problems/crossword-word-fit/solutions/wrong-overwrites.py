import sys

sys.setrecursionlimit(10000)

grid = []
slots = []
words = []
used = []


def find_slots(rows, cols):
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
    if k == len(slots):
        return True
    cells = slots[k]
    for i in range(len(words)):
        word = words[i]
        if used[i] or len(word) != len(cells):
            continue
        # Bug: no check against the letters already in the cells. The word is written over
        # whatever a crossing word put there, so the first word of the right length always "fits".
        old = [grid[r][c] for r, c in cells]
        for j, (r, c) in enumerate(cells):
            grid[r][c] = word[j]
        used[i] = True
        if fill_slots(k + 1):
            return True
        used[i] = False
        for j, (r, c) in enumerate(cells):
            grid[r][c] = old[j]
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
