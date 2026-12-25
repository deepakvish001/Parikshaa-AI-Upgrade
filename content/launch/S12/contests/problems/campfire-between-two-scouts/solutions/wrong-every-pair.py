import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, fx, fy = data[:3]
    v = [(data[i] - fx, data[i + 1] - fy) for i in range(3, 3 + 2 * n, 2)]
    total = 0
    for i in range(n):
        ax, ay = v[i]
        for j in range(i + 1, n):
            bx, by = v[j]
            if ax * by == ay * bx and ax * bx + ay * by < 0:
                total += 1
    print(total)


main()
