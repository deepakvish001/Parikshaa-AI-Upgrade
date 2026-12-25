import sys


def best(n):
    if n == 1:
        return 0
    if n % 2 == 0:
        return 1 + best(n // 2)
    return 1 + min(best(n - 1), best(n + 1))


def main():
    data = sys.stdin.read().split()
    print(*[best(int(word)) for word in data[1:]])


main()
