import sys

# Bug: counts the cells before ring d as d * (2 * (n + m) - 4), as if every outer ring were as
# long as the outermost one. Each ring is 8 cells shorter than the one outside it, so from
# ring 2 inward the count is too big.
data = sys.stdin.buffer.read().split()
n, m, q = int(data[0]), int(data[1]), int(data[2])
out = []
pos = 3
for _ in range(q):
    r, c = int(data[pos]), int(data[pos + 1])
    pos += 2
    d = min(r - 1, c - 1, n - r, m - c)
    before = d * (2 * (n + m) - 4)
    h, w = n - 2 * d, m - 2 * d
    rr, cc = r - d, c - d
    if rr == 1:
        off = cc - 1
    elif cc == w:
        off = (w - 1) + (rr - 1)
    elif rr == h:
        off = (w - 1) + (h - 1) + (w - cc)
    else:
        off = 2 * (w - 1) + (h - 1) + (h - rr)
    out.append(before + off + 1)
sys.stdout.write("\n".join(map(str, out)) + "\n")
