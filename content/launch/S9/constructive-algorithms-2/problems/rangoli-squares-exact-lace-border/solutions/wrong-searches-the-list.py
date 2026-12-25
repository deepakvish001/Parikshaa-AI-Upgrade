import sys


def rangoli_shape(k, p):
    # Return a list of (row, column) pairs, or [] when it cannot be done.
    half = p // 2
    if p % 2 == 1 or half > k + 1:
        return []
    rows = 1
    while rows < half and rows * (half - rows) < k:
        rows += 1
    if rows >= half:
        return []
    cols = half - rows
    cells = [(1, c) for c in range(1, cols + 1)]
    cells += [(r, 1) for r in range(2, rows + 1)]
    while len(cells) < k:
        for r, c in ((x, y) for x in range(2, rows + 1) for y in range(2, cols + 1)):
            if (r, c) not in cells:
                cells.append((r, c))
                break
    return cells


def main():
    k, p = map(int, sys.stdin.read().split())
    cells = rangoli_shape(k, p)
    if not cells:
        print("NO")
    else:
        print("YES")
        print("\n".join(f"{r} {c}" for r, c in cells))


main()
