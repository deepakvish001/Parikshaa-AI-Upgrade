import sys


def best_pay(m, e):
    return sum(max(a, b) for a, b in zip(m, e))


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(best_pay(data[1:n + 1], data[n + 1:]))


main()
