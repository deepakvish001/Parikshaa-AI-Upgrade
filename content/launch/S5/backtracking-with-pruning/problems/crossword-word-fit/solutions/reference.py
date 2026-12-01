import sys

sys.setrecursionlimit(10000)

grid = []
words = []
used = []
slots = []


def find_slots(rows, cols):
    # Every maximal run of '-' of length at least 2, across and down, as (r, c, dr, dc, length),
    # in the order the search fills them.
    found = []
    for dr, dc in ((0, 1), (1, 0)):
        for r in range(rows):
            for c in range(cols):
                if grid[r][c] != '-':
                    continue
                pr, pc = r - dr, c - dc
                if 0 <= pr < rows and 0 <= pc < cols and grid[pr][pc] == '-':
                    continue  # not the first cell of its run
                length = 0
                while r + dr * length < rows and c + dc * length < cols and grid[r + dr * length][c + dc * length] == '-':
                    length += 1
                if length >= 2:
                    found.append((r, c, dr, dc, length))
    return order_slots(found)


def crosses(a, b):
    # Do slots a and b share a cell?
    cells_a = {(a[0] + a[2] * j, a[1] + a[3] * j) for j in range(a[4])}
    return any((b[0] + b[2] * j, b[1] + b[3] * j) in cells_a for j in range(b[4]))


def order_slots(found):
    # Most constrained first: the longest slot, then always the slot that crosses the most slots
    # already chosen (ties: the longer one, then the first found). Each crossing fixes a letter.
    ordered = []
    left = list(found)
    while left:
        best, best_key = 0, None
        for idx, s in enumerate(left):
            key = (sum(1 for t in ordered if crosses(s, t)), s[4])
            if best_key is None or key > best_key:
                best, best_key = idx, key
        ordered.append(left.pop(best))
    return ordered


def fits(word, r, c, dr, dc):
    # Every cell of the slot is still empty or already holds the same letter.
    for j in range(len(word)):
        ch = grid[r + dr * j][c + dc * j]
        if ch != '-' and ch != word[j]:
            return False
    return True


def fill_slot(i):
    # Slots 0..i-1 are filled. Fill slots i, i+1, ... and return True when the whole grid is filled.
    if i == len(slots):
        return True
    r, c, dr, dc, length = slots[i]
    for w in range(len(words)):
        word = words[w]
        if used[w] or len(word) != length:
            continue
        if not fits(word, r, c, dr, dc):
            continue  # viz: clash
        wrote = []
        for j in range(length):
            rr, cc = r + dr * j, c + dc * j
            if grid[rr][cc] == '-':
                grid[rr][cc] = word[j]
                wrote.append((rr, cc))
        used[w] = True  # viz: place
        if fill_slot(i + 1):
            return True
        used[w] = False  # viz: undo
        for rr, cc in wrote:
            grid[rr][cc] = '-'
    return False


def main():
    global grid, words, used, slots
    data = sys.stdin.read().split()
    rows, cols = int(data[0]), int(data[1])
    grid = [list(data[2 + r]) for r in range(rows)]
    k = int(data[2 + rows])
    words = data[3 + rows:3 + rows + k]
    used = [False] * k
    slots = find_slots(rows, cols)
    fill_slot(0)
    sys.stdout.write("\n".join("".join(row) for row in grid) + "\n")


main()
