import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split()
if len(head) != 2:
    fail("line 1: expected rows and cols")
rows, cols = int(head[0]), int(head[1])
if not (1 <= rows <= 8 and 1 <= cols <= 8):
    fail(f"rows = {rows}, cols = {cols}: each must be in 1..8")
if len(lines) != rows + 3:
    fail(f"expected {rows + 3} lines, got {len(lines)}")
grid = lines[1:1 + rows]
for r, row in enumerate(grid):
    if len(row) != cols or any(ch not in "-+" for ch in row):
        fail(f"line {r + 2}: expected {cols} characters of '-' and '+'")
k = int(lines[1 + rows])
if not 1 <= k <= 8:
    fail(f"k = {k} is outside 1..8")
words = lines[2 + rows].split(" ")
if len(words) != k:
    fail(f"expected {k} words, got {len(words)}")
for w in words:
    if not (2 <= len(w) <= 8 and all("A" <= ch <= "Z" for ch in w)):
        fail(f"word {w!r}: must be 2..8 capital letters")
if len(set(words)) != k:
    fail("the words are not distinct")

slots = []
covered = set()
for dr, dc in ((0, 1), (1, 0)):
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != '-':
                continue
            if r - dr >= 0 and c - dc >= 0 and grid[r - dr][c - dc] == '-':
                continue
            n = 0
            while r + dr * n < rows and c + dc * n < cols and grid[r + dr * n][c + dc * n] == '-':
                n += 1
            if n >= 2:
                slots.append((r, c, dr, dc, n))
                covered.update((r + dr * j, c + dc * j) for j in range(n))
if len(slots) != k:
    fail(f"{len(slots)} slots but {k} words")
for r in range(rows):
    for c in range(cols):
        if grid[r][c] == '-' and (r, c) not in covered:
            fail(f"cell ({r}, {c}) is '-' but in no slot")

g = [list(row) for row in grid]
used = [False] * k
total = [0]


def go(i):
    if total[0] >= 2:
        return
    if i == len(slots):
        total[0] += 1
        return
    r, c, dr, dc, n = slots[i]
    for w, word in enumerate(words):
        if used[w] or len(word) != n:
            continue
        if any(g[r + dr * j][c + dc * j] not in ('-', word[j]) for j in range(n)):
            continue
        wrote = []
        for j in range(n):
            if g[r + dr * j][c + dc * j] == '-':
                g[r + dr * j][c + dc * j] = word[j]
                wrote.append((r + dr * j, c + dc * j))
        used[w] = True
        go(i + 1)
        used[w] = False
        for a, b in wrote:
            g[a][b] = '-'


go(0)
if total[0] != 1:
    fail(f"the puzzle has {total[0]} solutions, not exactly 1" if total[0] < 2 else "the puzzle has 2 or more solutions")
