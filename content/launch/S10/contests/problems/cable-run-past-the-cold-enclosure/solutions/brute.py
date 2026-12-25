import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    pts = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]

    def turn(o, a, b):
        return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])

    at = 2 + 2 * n
    for _ in range(q):
        p = (data[at], data[at + 1])
        r = (data[at + 2], data[at + 3])
        at += 4
        plus = minus = False
        for c in pts:
            side = turn(p, r, c)
            if side >= 0:
                plus = True
            if side <= 0:
                minus = True
        hit = plus and minus
        if hit:
            for i in range(n):
                a, b = pts[i - 1], pts[i]
                if turn(a, b, p) < 0 and turn(a, b, r) < 0:
                    hit = False
                    break
        print("YES" if hit else "NO")


main()
