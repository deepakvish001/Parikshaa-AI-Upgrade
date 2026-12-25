import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, P = data[0], data[1], data[2]
    h = data[3:3 + n]
    for k in range(q):
        l, r, x = data[3 + n + 3 * k:6 + n + 3 * k]
        for i in range(l - 1, r):
            h[i] += x
        best = no_push = one_push = 1
        for i in range(1, n):
            rise = h[i] - h[i - 1]
            if rise <= 0:
                no_push += 1
                one_push += 1
            elif rise <= P:
                one_push = no_push + 1
                no_push = 1
            else:
                no_push = one_push = 1
            best = max(best, one_push)
        print(best)


main()
