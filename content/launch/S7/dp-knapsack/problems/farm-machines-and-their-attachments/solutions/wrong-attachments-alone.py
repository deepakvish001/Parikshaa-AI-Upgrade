import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, B = data[0], data[1], data[2]
    mid = 3 + 2 * n
    goods = list(zip(data[3:mid:2], data[4:mid:2])) + list(zip(data[mid + 1::3], data[mid + 2::3]))
    best = [0] * (B + 1)
    for c, g in goods:
        for x in range(B, c - 1, -1):
            best[x] = max(best[x], best[x - c] + g)
    print(best[B])


main()
