import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    w = data[2:2 + n]
    total = [0]
    for x in w:
        total.append(total[-1] + x)
    log = [w]
    low = [w]
    j = 1
    while (1 << j) <= n:
        h = 1 << (j - 1)
        log.append([max(log[-1][i], log[-1][i + h]) for i in range(n - 2 * h + 1)])
        low.append([min(low[-1][i], low[-1][i + h]) for i in range(n - 2 * h + 1)])
        j += 1
    for i in range(q):
        l, r = data[2 + n + 2 * i] - 1, data[3 + n + 2 * i]
        k = (r - l).bit_length() - 1
        big = max(log[k][l], log[k][r - (1 << k)])
        small = min(low[k][l], low[k][r - (1 << k)])
        print(max(small, big - (total[r] - total[l] - big)))


main()
