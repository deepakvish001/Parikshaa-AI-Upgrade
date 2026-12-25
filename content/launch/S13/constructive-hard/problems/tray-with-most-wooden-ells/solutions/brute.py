import sys


def main():
    sys.setrecursionlimit(10**6)
    n, m = map(int, sys.stdin.read().split())
    line = {(0, 0), (1, 0), (2, 0), (2, 1)}
    shapes = set()
    for flip in (1, -1):
        s = {(a, b * flip) for a, b in line}
        for _ in range(4):
            s = {(b, -a) for a, b in s}
            a0, b0 = min(s)
            shapes.add(tuple(sorted((a - a0, b - b0) for a, b in s)))
    shapes = sorted(shapes, reverse=True)
    tray = {(i, j): 0 for i in range(n) for j in range(m)}
    squares = list(tray)

    def go(at, free, left):
        if left == 0:
            return True
        if free < 4 * left:
            return False
        i, j = squares[at]
        if tray[i, j]:
            return go(at + 1, free, left)
        for s in shapes:
            spots = [(i + a, j + b) for a, b in s]
            if all(tray.get(q, 1) == 0 for q in spots):
                for q in spots:
                    tray[q] = left
                if go(at + 1, free - 4, left - 1):
                    return True
                for q in spots:
                    tray[q] = 0
        return go(at + 1, free - 1, left)

    k = n * m // 4
    while not go(0, n * m, k):
        k -= 1
    print(k)
    for i in range(n):
        print(*[tray[i, j] for j in range(m)])


main()
