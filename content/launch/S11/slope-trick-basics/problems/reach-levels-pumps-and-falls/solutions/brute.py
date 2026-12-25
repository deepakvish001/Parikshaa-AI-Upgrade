import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = data[1:n + 1]
    u = data[n + 1:2 * n]
    d = data[2 * n:]
    levels = sorted(set(a))  # some best choice uses only the given heights
    best = [abs(x - a[0]) for x in levels]
    for i in range(1, n):
        nxt = []
        for x in levels:
            options = []
            for y, value in zip(levels, best):
                joint = u[i - 1] * (x - y) if x > y else d[i - 1] * (y - x)
                options.append(value + joint)
            nxt.append(min(options) + abs(x - a[i]))
        best = nxt
    print(min(best))


main()
