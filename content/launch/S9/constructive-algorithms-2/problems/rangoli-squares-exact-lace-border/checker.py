import sys


def fail(msg):
    print(msg)
    sys.exit(1)


def main():
    k, p = map(int, open(sys.argv[1]).read().split())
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
    if len(out) != 2 * k + 1:
        fail("expected k squares")
    cells = set()
    for i in range(k):
        a, b = out[2 * i + 1], out[2 * i + 2]
        if not (a.isdigit() and b.isdigit()) or len(a) > 7 or len(b) > 7:
            fail("not a number")
        r, c = int(a), int(b)
        if not (1 <= r <= 100000 and 1 <= c <= 100000):
            fail("row or column out of range")
        cells.add((r, c))
    if len(cells) != k:
        fail("a square is given twice")
    border = 0
    start = next(iter(cells))
    seen = {start}
    stack = [start]
    for r, c in cells:
        for d in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if d not in cells:
                border += 1
    while stack:
        r, c = stack.pop()
        for d in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if d in cells and d not in seen:
                seen.add(d)
                stack.append(d)
    if len(seen) != k:
        fail("the squares are not one piece")
    if border != p:
        fail(f"the border is {border}, not {p}")


main()
