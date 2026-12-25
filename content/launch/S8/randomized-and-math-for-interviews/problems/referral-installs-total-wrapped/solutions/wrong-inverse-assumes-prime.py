import sys


def counter_shows(a, r, n, m):
    if r == 1:
        return a % m * (n % m) % m
    top = (pow(r, n, m) - 1) % m
    return a % m * top % m * pow(r - 1, m - 2, m) % m if m > 1 else 0


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    for c in range(data[0]):
        print(counter_shows(*data[1 + 4 * c:5 + 4 * c]))


main()
