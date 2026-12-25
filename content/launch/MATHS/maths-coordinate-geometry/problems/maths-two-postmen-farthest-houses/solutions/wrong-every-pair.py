import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    h = [(int(data[1 + 3 * i]), int(data[2 + 3 * i]), data[3 + 3 * i]) for i in range(n)]
    best = -1
    for i in range(n):
        a, b, c = h[i]
        for j in range(i):
            u, v, w = h[j]
            if c != w:
                d = abs(a - u) + abs(b - v)
                if d > best:
                    best = d
    print(best)


main()
