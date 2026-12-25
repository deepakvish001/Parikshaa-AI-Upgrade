import sys


def min_fill(n, m, grid):
    # grid is a list of n strings of length m. Return the fewest cells to fill.
    flat = "".join(grid)

    def around(cell):
        r, c = divmod(cell, m)
        if r > 0:
            yield cell - m
        if r < n - 1:
            yield cell + m
        if c > 0:
            yield cell - 1
        if c < m - 1:
            yield cell + 1

    start = flat.index("L")
    seen = [0] * (n * m)
    seen[start] = 1
    patch = [start]
    for cell in patch:
        r0, c0 = divmod(cell, m)
        near = [a * m + b for a in range(max(0, r0 - 1), min(n, r0 + 2)) for b in range(max(0, c0 - 1), min(m, c0 + 2))]
        for nxt in near:
            if flat[nxt] == "L" and not seen[nxt]:
                seen[nxt] = 1
                patch.append(nxt)
    ring = patch
    steps = 0
    while ring:
        wider = []
        for cell in ring:
            for nxt in around(cell):
                if not seen[nxt]:
                    if flat[nxt] == "L":
                        return steps
                    seen[nxt] = 1  # viz: spread
                    wider.append(nxt)
        ring = wider
        steps += 1
    return steps


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    print(min_fill(n, m, data[2:2 + n]))


main()
