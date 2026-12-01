import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])

    def before(d):
        # Seats in the d outer rings: the whole hall minus the (n - 2d) x (m - 2d) inside.
        return n * m - (n - 2 * d) * (m - 2 * d)

    def where(r, c):
        # Ring d, the seats before it, and the steps from the ring's first seat.
        d = min(r - 1, c - 1, n - r, m - c)
        h, w = n - 2 * d, m - 2 * d
        top, left, bottom, right = d + 1, d + 1, n - d, m - d
        if r == top:  # top row, left to right
            off = c - left
        elif c == right:  # right column, top to bottom
            off = (w - 1) + (r - top)
        elif r == bottom:  # bottom row, right to left
            off = (w - 1) + (h - 1) + (right - c)
        else:  # left column, bottom to top
            off = 2 * (w - 1) + (h - 1) + (bottom - r)
        return d, before(d), off

    def ring_of(k):
        # The last ring d whose outer seats number fewer than k (binary search).
        lo, hi = 0, (min(n, m) - 1) // 2
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if before(mid) < k:
                lo = mid
            else:
                hi = mid - 1
        return lo

    pos = 3
    for _ in range(q):
        if data[pos] == b"P":
            r, c = int(data[pos + 1]), int(data[pos + 2])
            pos += 3
            d, bef, off = where(r, c)
            seat = bef + off + 1
            out.append(str(seat))                                              # viz: seat
        else:
            k = int(data[pos + 1])
            pos += 2
            d = ring_of(k)
            bef = before(d)
            o = k - 1 - bef
            h, w = n - 2 * d, m - 2 * d
            top, left, bottom, right = d + 1, d + 1, n - d, m - d
            if o <= w - 1:
                rr, cc = top, left + o
            elif o <= (w - 1) + (h - 1):
                rr, cc = top + o - (w - 1), right
            elif o <= 2 * (w - 1) + (h - 1):
                rr, cc = bottom, right - (o - (w - 1) - (h - 1))
            else:
                rr, cc = bottom - (o - 2 * (w - 1) - (h - 1)), left
            out.append(f"{rr} {cc}")                                           # viz: find
    sys.stdout.write("\n".join(out) + "\n")


main()
