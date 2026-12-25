import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, D = data[:3]
    a = data[3:3 + n]
    for j in range(q):
        l, r = data[3 + n + 2 * j], data[4 + n + 2 * j]
        s = sorted(a[l - 1:r])
        alone = 0
        i = 0
        while i < len(s):
            if i + 1 < len(s) and s[i + 1] - s[i] <= D:
                i += 2
            else:
                alone += 1
                i += 1
        print(alone)


main()
