import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, lo, hi = data[:3]
    a = data[3:3 + n]
    total = 0
    for left in range(n):
        for right in range(left, n):
            if lo <= right - left + 1 <= hi:
                total += min(a[left:right + 1])
    print(total)


main()
