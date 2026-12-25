import sys
import bisect


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, t, d = data[:3]
    w = data[3:]
    best = 0
    for left in range(n):
        row = []
        for right in range(left, n):
            bisect.insort(row, w[right])
            if len(row) >= t:
                if sum(row[-t:]) - sum(row[:t]) > d:
                    break
                best = max(best, len(row))
    print(best)


main()
