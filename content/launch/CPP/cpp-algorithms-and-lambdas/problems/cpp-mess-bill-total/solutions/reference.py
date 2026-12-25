import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    total = 0
    for i in range(data[0]):
        total += data[1 + 2 * i] * data[2 + 2 * i]
    print(total)


main()
