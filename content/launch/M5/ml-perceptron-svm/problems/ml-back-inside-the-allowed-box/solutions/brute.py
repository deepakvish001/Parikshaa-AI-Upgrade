import sys


def main():
    read = sys.stdin.readline
    for _ in range(int(read())):
        head = read().split()
        n, B = int(head[0]), float(head[1])
        homes = []
        for _ in range(n):
            v, c, top, y = map(float, read().split())
            homes.append((v, c, top, y))

        def amounts(balance, scale):
            return [min(top, max(0.0, v - (balance * y + scale) / c)) for v, c, top, y in homes]

        def balanced(scale):
            low, high = -20000.0, 20000.0
            for _ in range(100):
                mid = (low + high) / 2
                a = amounts(mid, scale)
                if sum(x * h[3] for x, h in zip(a, homes)) > 0:
                    low = mid
                else:
                    high = mid
            return amounts((low + high) / 2, scale)

        best = balanced(0.0)
        if sum(best) > B:
            low, high = 0.0, 5000.0
            for _ in range(100):
                mid = (low + high) / 2
                if sum(balanced(mid)) > B:
                    low = mid
                else:
                    high = mid
            best = balanced(high)
        print(" ".join("%.9f" % (x + 0.0) for x in best))


main()
