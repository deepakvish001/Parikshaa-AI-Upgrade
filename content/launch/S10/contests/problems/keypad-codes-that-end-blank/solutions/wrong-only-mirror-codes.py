import sys


def main():
    n = sys.stdin.readline().strip()
    size = len(n)
    total = 0
    for length in range(2, size, 2):
        total += 9 * 10 ** (length // 2 - 1)
    if size % 2 == 0:
        half = n[:size // 2]
        total += int(half) - 10 ** (size // 2 - 1)
        if int(half + half[::-1]) <= int(n):
            total += 1
    print(total % 1000000007)


main()
