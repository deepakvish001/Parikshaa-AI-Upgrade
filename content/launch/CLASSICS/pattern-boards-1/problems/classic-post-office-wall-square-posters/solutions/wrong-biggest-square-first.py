import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for k in range(data[0]):
        a, b = data[2 * k + 1], data[2 * k + 2]
        count = 0
        while a and b:
            if a < b:
                a, b = b, a
            count += a // b
            a %= b
        print(count)


main()
