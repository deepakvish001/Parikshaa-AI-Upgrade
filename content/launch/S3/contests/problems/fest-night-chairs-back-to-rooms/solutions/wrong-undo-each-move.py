import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    total = 0
    for i in range(data[0]):
        a, b = data[1 + 2 * i], data[2 + 2 * i]
        if a != b:
            total += 1 if a // 100 == b // 100 else 3
    print(total)


main()
