import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, t, d = data[:3]
    w = data[3:]
    best = 0
    for left in range(n):
        for right in range(left + t, n + 1):
            row = sorted(w[left:right])
            if sum(row[-t:]) - sum(row[:t]) <= d and right - left > best:
                best = right - left
    print(best)


main()
