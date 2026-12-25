import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a, b = data[1::2], data[2::2]
    sys.setrecursionlimit(10000)

    def grow(left, right):
        hour = right - left + 2
        if hour > n:
            return 1
        total = 0
        if left > 0 and a[left - 1] <= hour <= b[left - 1]:
            total += grow(left - 1, right)
        if right < n - 1 and a[right + 1] <= hour <= b[right + 1]:
            total += grow(left, right + 1)
        return total

    print(sum(grow(i, i) for i in range(n) if a[i] <= 1) % 1000000007)


main()
