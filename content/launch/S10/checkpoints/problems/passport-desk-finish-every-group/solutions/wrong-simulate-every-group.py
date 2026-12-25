import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1::2]]
    b = [int(x) for x in data[2::2]]
    total = 0
    for left in range(n):
        free = 0
        for right in range(left, n):
            if a[right] > free:
                free = a[right]
            free += b[right]
            total += free
    print(total % 1000000007)


main()
