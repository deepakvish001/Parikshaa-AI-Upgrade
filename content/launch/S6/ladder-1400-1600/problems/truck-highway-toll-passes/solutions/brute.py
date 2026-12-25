import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, k = data[0], data[1], data[2]
    road = data[3:3 + 3 * (n - 1)]
    p = [0, 0] + road[0::3]
    rest = data[3 + 3 * (n - 1):]
    used = [0] * (n + 1)
    for j in range(q):
        a, b = rest[2 * j], rest[2 * j + 1]
        while a != b:
            if a < b:
                a, b = b, a
            used[a] += 1
            a = p[a]
    best = [0] + [None] * k
    for i in range(2, n + 1):
        t, s = road[3 * (i - 2) + 1], road[3 * (i - 2) + 2]
        new = []
        for j in range(k + 1):
            options = []
            if best[j] is not None:
                options.append(best[j] + used[i] * t)
            if j and best[j - 1] is not None:
                options.append(best[j - 1] + s)
            new.append(min(options) if options else None)
        best = new
    print(min(x for x in best if x is not None))


main()
