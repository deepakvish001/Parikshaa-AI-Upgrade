import sys


def main():
    d = [int(v) for v in sys.stdin.read().split()]
    n, top = d[0], d[1]
    fee, rate = d[2::2], d[3::2]
    pieces = []
    for r, f in sorted(zip(rate, fee), key=lambda v: (-v[0], v[1])):
        if pieces and pieces[-1][1] == r:
            continue
        cross = 1
        while pieces:
            g, s, start = pieces[-1]
            cross = max(1, (f - g + s - r - 1) // (s - r))
            if cross > start:
                break
            pieces.pop()
            cross = 1
        if cross <= top:
            pieces.append((f, r, cross))
    ends = [p[2] - 1 for p in pieces[1:]] + [top]
    out = []
    for mine, r in zip(fee, rate):
        best = None
        for (f, s, start), end in zip(pieces, ends):
            h = end if f < mine else start
            v = (f + s * h - mine) // h
            if best is None or v > best:
                best = v
        cut = max(0, r - best)
        out.append(cut if cut <= r else -1)
    print(*out)


main()
