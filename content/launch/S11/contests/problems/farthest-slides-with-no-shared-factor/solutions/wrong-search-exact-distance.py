import sys
import math


def main():
    data = sys.stdin.read().split()
    a = [int(x) for x in data[1:]]
    n = len(a)

    def first(d):
        for i in range(n - d):
            if math.gcd(a[i], a[i + d]) == 1:
                return i + 1
        return 0

    low, high = 0, n - 1
    while low < high:
        mid = (low + high + 1) // 2
        if first(mid):
            low = mid
        else:
            high = mid - 1
    if low == 0:
        print(-1)
    else:
        print(low, first(low))


main()
