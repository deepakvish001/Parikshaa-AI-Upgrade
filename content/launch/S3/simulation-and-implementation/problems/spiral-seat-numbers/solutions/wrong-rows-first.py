import sys

# Bug: finds a seat's place on its ring by checking the 2 rows first (top, then
# bottom) and only then the 2 columns (left, then right). That is fine for every
# ring at least 2 seats wide, but when a ring is a single column the left check
# catches seats that belong to the right column, and their numbers come out too big.
def main():
    data = sys.stdin.buffer.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])

    def before(d):
        return n * m - (n - 2 * d) * (m - 2 * d)

    out = []
    pos = 3
    for _ in range(q):
        if data[pos] == b"P":
            r, c = int(data[pos + 1]), int(data[pos + 2])
            pos += 3
            d = min(r - 1, c - 1, n - r, m - c)
            h, w = n - 2 * d, m - 2 * d
            top, left, bottom, right = d + 1, d + 1, n - d, m - d
            if r == top:
                off = c - left
            elif r == bottom:
                off = (w - 1) + (h - 1) + (right - c)
            elif c == left:
                off = 2 * (w - 1) + (h - 1) + (bottom - r)
            else:
                off = (w - 1) + (r - top)
            out.append(str(before(d) + off + 1))
        else:
            k = int(data[pos + 1])
            pos += 2
            lo, hi = 0, (min(n, m) - 1) // 2
            while lo < hi:
                mid = (lo + hi + 1) // 2
                if before(mid) < k:
                    lo = mid
                else:
                    hi = mid - 1
            d = lo
            o = k - 1 - before(d)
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
            out.append(f"{rr} {cc}")
    sys.stdout.write("\n".join(out) + "\n")


main()
