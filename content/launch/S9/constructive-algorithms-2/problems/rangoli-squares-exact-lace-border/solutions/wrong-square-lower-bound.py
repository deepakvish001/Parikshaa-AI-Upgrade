import sys


def rangoli_shape(k, p):
    # Return a list of (row, column) pairs, or [] when it cannot be done.
    half = p // 2
    side = 1
    while side * side < k:
        side += 1
    if p % 2 == 1 or half > k + 1 or half < 2 * side:
        return []
    rows = 1
    while rows < half and rows * (half - rows) < k:
        rows += 1
    if rows >= half:
        return []
    cols = half - rows
    cells = [(1, c) for c in range(1, cols + 1)]
    cells += [(r, 1) for r in range(2, rows + 1)]
    r, c = 2, 2
    while len(cells) < k:
        cells.append((r, c))  # viz: pour
        c += 1
        if c > cols:
            r, c = r + 1, 2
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
