import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, D = data[:3]
    a = data[3:3 + n]
    for j in range(q):
        l, r = data[3 + n + 2 * j], data[4 + n + 2 * j]
        s = sorted(a[l - 1:r])
        alone = 0
        for i, v in enumerate(s):
            left = i > 0 and v - s[i - 1] <= D
            right = i + 1 < len(s) and s[i + 1] - v <= D
            if not left and not right:
                alone += 1
        print(alone)


main()
