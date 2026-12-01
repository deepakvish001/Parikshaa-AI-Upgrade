import sys


def main():
    # Follows the ranger's rule literally: at every step it scans the whole column for its highest cell.
    data = sys.stdin.buffer.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    H = [[int(data[3 + r * m + c]) for c in range(m)] for r in range(n)]
    out = []
    pos = 3 + n * m
    for _ in range(q):
        c1, c2 = int(data[pos]) - 1, int(data[pos + 1]) - 1
        pos += 2
        lo, hi = c1, c2
        res = None
        while lo <= hi:
            mid = (lo + hi) // 2
            r = max(range(n), key=lambda x: H[x][mid])
            if mid > c1 and H[r][mid - 1] > H[r][mid]:
                hi = mid - 1
            elif mid < c2 and H[r][mid + 1] > H[r][mid]:
                lo = mid + 1
            else:
                res = (r, mid)
                break
        # the answer must be a hilltop of the strip
        r, c = res
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            rr, cc = r + dr, c + dc
            if 0 <= rr < n and c1 <= cc <= c2:
                assert H[rr][cc] < H[r][c]
        out.append(f"{r + 1} {c + 1}")
    sys.stdout.write("\n".join(out) + "\n")


main()
