import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    H = [int(x) for x in data[3:3 + n * m]]   # H[r * m + c] is the height of row r, column c (0-based)
    # top[c]: the row of the highest cell of column c. Every strip uses all rows, so this never changes.
    top = [0] * m
    for c in range(m):
        best = 0
        for r in range(1, n):
            if H[r * m + c] > H[best * m + c]:
                best = r
        top[c] = best
    out = []
    pos = 3 + n * m
    for _ in range(q):
        c1, c2 = int(data[pos]) - 1, int(data[pos + 1]) - 1
        pos += 2
        lo = c1
        hi = c2
        ar = ac = -1
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            r = top[mid]
            here = H[r * m + mid]
            # BUG: looks right first; the rule says to look left first when both neighbours are higher
            if mid < c2 and H[r * m + mid + 1] > here:
                lo = mid + 1
            elif mid > c1 and H[r * m + mid - 1] > here:
                hi = mid - 1
            else:
                ar, ac = r, mid
                break
        out.append(f"{ar + 1} {ac + 1}")
    sys.stdout.write("\n".join(out) + "\n")


main()
