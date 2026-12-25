import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for case in range(data[0]):
        n, m, a, b, k = data[1 + 5 * case:6 + 5 * case]
        if k > max(0, n - a + 1) * max(0, m - b + 1):
            print(-1)
            continue
        best, shape = 0 if k == 0 else None, set()
        for flip in (False, True) if k else ():
            rows, cols, tall, wide = (m, n, b, a) if flip else (n, m, a, b)
            for h in range(tall, rows + 1):
                for w in range(wide - 1, cols + 1):
                    for extra in range(h):
                        if extra and w == cols:
                            break
                        cells = {(i, j) for i in range(h) for j in range(w)}
                        cells |= {(i, w) for i in range(extra)}
                        found = sum(all((i + x, j + y) in cells for x in range(tall) for y in range(wide)) for i, j in cells)
                        if found == k and (best is None or len(cells) < best):
                            best, shape = len(cells), {(j, i) for i, j in cells} if flip else cells
        for i in range(n):
            print("".join("#" if (i, j) in shape else "." for j in range(m)))


main()
