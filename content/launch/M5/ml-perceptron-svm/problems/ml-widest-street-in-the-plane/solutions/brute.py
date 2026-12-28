import sys


def main():
    read = sys.stdin.readline
    for _ in range(int(read())):
        m, k = map(int, read().split())
        tea = [tuple(map(int, read().split())) for _ in range(m)]
        toy = [tuple(map(int, read().split())) for _ in range(k)]
        ways = set()
        for p in tea:
            for q in toy:
                ways.add((p[0] - q[0], p[1] - q[1]))
        for crowd in (tea, toy):
            for p in crowd:
                for q in crowd:
                    ways.add((p[1] - q[1], q[0] - p[0]))
        ways.discard((0, 0))
        best = None
        for a, b in ways:
            low = min(a * x + b * y for x, y in tea)
            high = max(a * x + b * y for x, y in toy)
            gap, size = low - high, a * a + b * b
            if gap > 0 and (best is None or gap * gap * best[1] > best[0] * best[0] * size):
                best = (gap, size, a, b, low, high)
        if best is None:
            print("0.000000000 0.000000000 0.000000000 0.000000000 0")
            continue
        gap, size, a, b, low, high = best
        long = size ** 0.5
        touch = sum(a * x + b * y == low for x, y in tea) + sum(a * x + b * y == high for x, y in toy)
        print("%.9f %.9f %.9f %.9f %d" % (gap / long, a / long, b / long, (low + high) / 2 / long, touch))


main()
