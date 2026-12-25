import sys


def least_loss(s, x, r):
    total = sum(r)

    def walk(order):
        at, t, lost = s, 0, 0
        for p, w in order:
            t += p - at if p > at else 2 * (at - p)
            at = p
            lost += t * w
        return lost

    below = sorted([(p, w) for p, w in zip(x, r) if p < s], reverse=True)
    above = sorted((p, w) for p, w in zip(x, r) if p >= s)
    return min(walk(below + above), walk(above + below)) if total else 0


def main():
    data = sys.stdin.read().split()
    n, s = int(data[0]), int(data[1])
    x = [int(v) for v in data[2:2 + n]]
    r = [int(v) for v in data[2 + n:]]
    print(least_loss(s, x, r))


main()
