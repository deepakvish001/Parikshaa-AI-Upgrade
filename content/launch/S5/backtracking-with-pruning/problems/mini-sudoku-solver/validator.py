import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def box_of(r, c):
    return (r // 2) * 2 + c // 3


def count_solutions(g, limit):
    rows, cols, boxes = [0] * 6, [0] * 6, [0] * 6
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
            cnt = 6 - bin((rows[r] | cols[c] | boxes[box_of(r, c)]) >> 1).count("1")
            if cnt < best_cnt:
                best, best_cnt = i, cnt
        empty[k], empty[best] = empty[best], empty[k]
        r, c = empty[k]
        bx = box_of(r, c)
        used = rows[r] | cols[c] | boxes[bx]
        for d in range(1, 7):
            b = 1 << d
            if not used & b:
                rows[r] |= b; cols[c] |= b; boxes[bx] |= b
                go(k + 1)
                rows[r] ^= b; cols[c] ^= b; boxes[bx] ^= b
        empty[k], empty[best] = empty[best], empty[k]

    go(0)
    return found[0]


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
t = int(lines[0])
if not 1 <= t <= 20:
    fail(f"t = {t} is outside 1..20")
if len(lines) != 1 + 6 * t:
    fail(f"expected {1 + 6 * t} lines, got {len(lines)}")
for q in range(t):
    rows = lines[1 + 6 * q:7 + 6 * q]
    for i, row in enumerate(rows):
        if len(row) != 6 or any(ch not in ".123456" for ch in row):
            fail(f"line {2 + 6 * q + i}: expected 6 characters of '.' and 1..6")
    g = [[0 if ch == '.' else int(ch) for ch in row] for row in rows]
    k = count_solutions(g, 2)
    if k != 1:
        fail(f"puzzle {q + 1} has {k if k < 2 else 'more than one'} solutions, not exactly 1")
