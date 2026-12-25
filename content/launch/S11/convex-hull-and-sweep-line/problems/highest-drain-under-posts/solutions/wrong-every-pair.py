import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    pts = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    for X in map(int, data[2 + 2 * n:]):
        left = [p for p in pts if p[0] <= X]
        right = [p for p in pts if p[0] >= X]
        best = None
        for ax, ay in left:
            for bx, by in right:
                h = min(ay, by) if ax == bx else ay + (by - ay) * (X - ax) / (bx - ax)
                if best is None or h < best:
                    best = h
        print("%.9f" % best)


main()
