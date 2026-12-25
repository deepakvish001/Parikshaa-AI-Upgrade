import sys


def fail(reason):
    print(reason)
    sys.exit(1)


def main():
    k, r, c = map(int, open(sys.argv[1]).read().split())
    given = open(sys.argv[3]).read().split()
    side = 1 << k
    pieces = (side * side - 1) // 3
    if len(given) != side * side:
        fail("wrong number of cells")
    try:
        values = [int(x) for x in given]
    except ValueError:
        fail("not an integer")
    cells = [[] for _ in range(pieces + 1)]
    for at, value in enumerate(values):
        if value < 0 or value > pieces:
            fail("a paver number out of range")
        cells[value].append(divmod(at, side))
    if cells[0] != [(r - 1, c - 1)]:
        fail("only the tap's cell may hold 0")
    for number in range(1, pieces + 1):
        three = cells[number]
        if len(three) != 3:
            fail(f"paver {number} does not cover exactly three cells")
        rows = [x for x, _ in three]
        cols = [y for _, y in three]
        if max(rows) - min(rows) != 1 or max(cols) - min(cols) != 1:
            fail(f"paver {number} is not L-shaped")


main()
