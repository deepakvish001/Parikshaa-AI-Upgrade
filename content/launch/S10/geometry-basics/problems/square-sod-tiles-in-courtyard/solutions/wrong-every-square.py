import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    p = [(d[1 + 2 * i], d[2 + 2 * i]) for i in range(n)]
    xs = [a for a, _ in p]
    ys = [b for _, b in p]

    def inside(px, py):
        seen = set()
        for i in range(n):
            (ax, ay), (bx, by) = p[i - 1], p[i]
            v = (bx - ax) * (py - ay) - (by - ay) * (px - ax)
            if v:
                seen.add(v > 0)
        return len(seen) < 2

    total = 0
    for a in range(min(xs), max(xs)):
        for b in range(min(ys), max(ys)):
            if all(inside(a + i, b + j) for i in (0, 1) for j in (0, 1)):
                total += 1
    print(total)


main()
