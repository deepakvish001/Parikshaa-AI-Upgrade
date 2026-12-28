import sys
import math


def lost_colours(known, colours, asked, peg):
    turn = 2 * math.pi

    def far(p):
        return math.hypot(p[0] - peg[0], p[1] - peg[1])

    def way(p):
        return math.atan2(p[1] - peg[1], p[0] - peg[0]) % turn

    by_far = sorted((far(p), c) for p, c in zip(known, colours))
    by_way = sorted((way(p), c) for p, c in zip(known, colours))
    n = len(known)
    changes_far = sum(1 for i in range(1, n) if by_far[i][1] != by_far[i - 1][1])
    changes_way = sum(1 for i in range(n) if by_way[i][1] != by_way[i - 1][1])
    out = []
    for p in asked:
        if changes_far < changes_way:
            v = far(p)
            out.append(min((abs(v - w), c) for w, c in by_far)[1])
        else:
            v = way(p)
            out.append(min((min(abs(v - w), turn - abs(v - w)), c) for w, c in by_way)[1])
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        peg = [float(data[at + 2]), float(data[at + 3])]
        at += 4
        known, colours, asked = [], [], []
        for _ in range(n):
            known.append((float(data[at]), float(data[at + 1])))
            colours.append(int(data[at + 2]))
            at += 3
        for _ in range(m):
            asked.append((float(data[at]), float(data[at + 1])))
            at += 2
        print(*lost_colours(known, colours, asked, peg))


main()
