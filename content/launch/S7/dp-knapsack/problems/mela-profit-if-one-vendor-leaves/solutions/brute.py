import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, W = data[0], data[1]
    out = []
    for k in range(n):
        sets = [(0, 0)]
        for i in range(n):
            if i != k:
                w, f = data[2 + 2 * i], data[3 + 2 * i]
                sets += [(x + w, y + f) for x, y in sets if x + w <= W]
        out.append(max(y for x, y in sets))
    print(*out)


main()
