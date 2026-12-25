import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    top, n, k = data[:3]
    total, first = 0, 0
    for number in range(1, top + 1):
        false = 0
        for i in range(n):
            t, x = data[3 + 2 * i], data[4 + 2 * i]
            if (t == 1 and number < x) or (t == 2 and number > x) or (t == 3 and number == x):
                false += 1
        if false == k:
            total += 1
            if first == 0:
                first = number
    print(total, first)


main()
