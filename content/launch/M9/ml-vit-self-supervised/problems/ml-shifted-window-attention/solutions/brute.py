import sys
import math


def times(row, table):
    return [sum(v * line[c] for v, line in zip(row, table)) for c in range(len(table[0]))]


def solve(x, H, W, WQ, WK, WV, bias, mh, mw, sh, sw):
    d = len(WQ[0])
    q = [times(r, WQ) for r in x]
    k = [times(r, WK) for r in x]
    v = [times(r, WV) for r in x]
    fence_row = set(range(sh, H, mh))
    fence_col = set(range(sw, W, mw))

    def parted(a, b, fences):
        return any(g in fences for g in range(min(a, b) + 1, max(a, b) + 1))

    out = []
    for r in range(H):
        rows = [y for y in range(H) if not parted(r, y, fence_row)]
        for c in range(W):
            cols = [y for y in range(W) if not parted(c, y, fence_col)]
            a = r * W + c
            friends = [(y, z) for y in rows for z in cols]
            score = []
            for y, z in friends:
                b = y * W + z
                s = sum(e * f for e, f in zip(q[a], k[b])) / math.sqrt(d)
                score.append(s + bias[r - y + mh - 1][c - z + mw - 1])
            top = max(score)
            power = [math.exp(s - top) for s in score]
            whole = sum(power)
            mix = [0.0] * d
            for w, (y, z) in zip(power, friends):
                for i in range(d):
                    mix[i] += w / whole * v[y * W + z][i]
            out.append(mix)
    return out


def main():
    lines = sys.stdin.read().split("\n")
    at = 1

    def table(rows):
        nonlocal at
        out = [[float(v) for v in line.split()] for line in lines[at:at + rows]]
        at += rows
        return out

    for _ in range(int(lines[0])):
        H, W, D, d = map(int, lines[at].split())
        mh, mw, sh, sw = map(int, lines[at + 1].split())
        at += 2
        x = table(H * W)
        WQ, WK, WV = table(D), table(D), table(D)
        bias = table(2 * mh - 1)
        for row in solve(x, H, W, WQ, WK, WV, bias, mh, mw, sh, sw):
            print(" ".join("%.6f" % v for v in row))


main()
