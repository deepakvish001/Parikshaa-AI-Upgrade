import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    out = []
    pos = 3
    for _ in range(q):
        r, c = int(data[pos]), int(data[pos + 1])
        pos += 2
        d = min(r - 1, c - 1, n - r, m - c)   # ring of (r, c); ring 0 is the outer border
        before = 2 * d * (n + m) - 4 * d * d   # viz: ring
        h, w = n - 2 * d, m - 2 * d   # ring d spans h rows and w columns
        rr, cc = r - d, c - d   # position inside ring d, 1-based
        if rr == 1:   # top side, left to right
            off = cc - 1
        elif cc == w:   # right side, top to bottom
            off = (w - 1) + (rr - 1)
        elif rr == h:   # bottom side, right to left
            off = (w - 1) + (h - 1) + (w - cc)
        else:   # left side, bottom to top
            off = 2 * (w - 1) + (h - 1) + (h - rr)
        ans = before + off + 1
        out.append(ans)   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
