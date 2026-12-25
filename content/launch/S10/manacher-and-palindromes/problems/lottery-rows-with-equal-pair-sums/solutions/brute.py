import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    a = data[2:]
    total = 0
    for left in range(n):
        for right in range(left + k - 1, n):
            sums = {a[left + i] + a[right - i] for i in range(right - left + 1)}
            if len(sums) == 1:
                total += 1
    print(total)


main()
