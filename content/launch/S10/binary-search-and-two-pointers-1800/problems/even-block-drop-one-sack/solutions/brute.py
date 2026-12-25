import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d = data[0], data[1]
    w = data[2:]
    best, start = 0, 0
    for i in range(n):
        for j in range(i, n):
            s = sorted(w[i:j + 1])
            if len(s) <= 2 or s[-2] - s[0] <= d or s[-1] - s[1] <= d:
                if j - i + 1 > best:
                    best, start = j - i + 1, i + 1
    print(best, start)


main()
