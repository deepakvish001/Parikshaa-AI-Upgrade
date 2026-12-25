import sys


def fail(msg):
    print(msg)
    sys.exit(1)


def main():
    r, c, r1, c1, r2, c2 = map(int, open(sys.argv[1]).read().split())
    want = open(sys.argv[2]).read().split()
    out = open(sys.argv[3]).read().split()
    if not out or out[0] not in ("YES", "NO"):
        fail("the first word must be YES or NO")
    if out[0] != want[0]:
        fail(f"expected {want[0]}")
    if out[0] == "NO":
        if len(out) != 1:
            fail("extra tokens after NO")
        return
    rows = out[1:]
    if len(rows) != r or any(len(row) != c for row in rows):
        fail("expected r rows of c characters")
    move = {"L": (0, -1, "R"), "R": (0, 1, "L"), "U": (-1, 0, "D"), "D": (1, 0, "U")}
    lamps = {(r1 - 1, c1 - 1), (r2 - 1, c2 - 1)}
    for i, row in enumerate(rows):
        for j, ch in enumerate(row):
            if ((i, j) in lamps) != (ch == "*"):
                fail(f"* must be exactly on the diyas (row {i + 1}, column {j + 1})")
            if ch == "*":
                continue
            if ch not in move:
                fail("unknown character")
            di, dj, back = move[ch]
            x, y = i + di, j + dj
            if not (0 <= x < r and 0 <= y < c) or rows[x][y] != back:
                fail(f"broken tile at row {i + 1}, column {j + 1}")


main()
