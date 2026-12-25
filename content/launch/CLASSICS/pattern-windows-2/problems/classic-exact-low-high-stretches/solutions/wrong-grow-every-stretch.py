import sys


def main():
    data = sys.stdin.read().split()
    n, lo, hi = int(data[0]), int(data[1]), int(data[2])
    a = [int(v) for v in data[3:3 + n]]
    total = 0
    for left in range(n):
        small = big = a[left]
        for right in range(left, n):
            v = a[right]
            if v < small:
                small = v
            if v > big:
                big = v
            if small == lo and big == hi:
                total += 1
    print(total)


main()
