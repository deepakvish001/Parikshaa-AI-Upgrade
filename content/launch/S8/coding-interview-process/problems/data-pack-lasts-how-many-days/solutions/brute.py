import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    used = data[2:n + 2]
    for k in range(q):
        l, x = data[n + 2 + 2 * k], data[n + 3 + 2 * k]
        days = 0
        for i in range(l - 1, n):
            if used[i] > x:
                break
            x -= used[i]
            days += 1
        print(days)


main()
