import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, p = data[:3]
    free = [0] * k
    served = end = 0
    for i in range(n):
        a, d = data[3 + 2 * i], data[4 + 2 * i]
        c = 0
        for j in range(k):
            if free[j] < free[c]:
                c = j
        start = max(a, free[c])
        if start - a <= p:
            free[c] = start + d
            served += 1
            end = max(end, start + d)
    print(served, end)


main()
