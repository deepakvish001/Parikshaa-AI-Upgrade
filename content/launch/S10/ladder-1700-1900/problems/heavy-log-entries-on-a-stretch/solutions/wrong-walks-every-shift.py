import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    flight = data[2:2 + n]
    weight = data[2 + n:2 + 2 * n]
    for k in range(q):
        l = data[2 + 2 * n + 2 * k]
        r = data[3 + 2 * n + 2 * k]
        best = {}
        written = 0
        for i in range(l - 1, r):
            if weight[i] > best.get(flight[i], 0):
                best[flight[i]] = weight[i]
                written += 1
        print(written)


main()
