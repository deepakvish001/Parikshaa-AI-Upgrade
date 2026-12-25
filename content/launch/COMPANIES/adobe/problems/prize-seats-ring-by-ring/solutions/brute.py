import sys


def main():
    data = sys.stdin.read().split()
    rows, cols, k = int(data[0]), int(data[1]), int(data[2])
    cells = data[3:]
    walk = []
    seen = set()
    d = 0
    while len(seen) < rows * cols:
        ring = set((r, c) for r in range(d, rows - d) for c in range(d, cols - d) if r in (d, rows - 1 - d) or c in (d, cols - 1 - d))
        moves = [(0, 1), (1, 0), (0, -1), (-1, 0)]
        if d % 2 == 1:
            moves = [(1, 0), (0, 1), (-1, 0), (0, -1)]
        r, c = d, d
        seen.add((r, c))
        walk.append(cells[r * cols + c])
        for dr, dc in moves:
            while (r + dr, c + dc) in ring and (r + dr, c + dc) not in seen:
                r, c = r + dr, c + dc
                seen.add((r, c))
                walk.append(cells[r * cols + c])
        d += 1
    picked = walk[k - 1::k]
    print(" ".join(picked) if picked else -1)


main()
