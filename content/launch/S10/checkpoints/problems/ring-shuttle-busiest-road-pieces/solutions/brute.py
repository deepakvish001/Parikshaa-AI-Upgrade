import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    arcs = []
    for j in range(m):
        a, b = int(data[2 + 2 * j]) - 1, int(data[3 + 2 * j]) - 1
        cw = (b - a) % n
        if cw <= n - cw:
            arcs.append((a, cw))
        else:
            arcs.append((b, n - cw))
    best, how = 0, 0
    for piece in range(n):
        load = 0
        for start, length in arcs:
            if (piece - start) % n < length:
                load += 1
        if load > best:
            best, how = load, 1
        elif load == best:
            how += 1
    print(best, how)


main()
