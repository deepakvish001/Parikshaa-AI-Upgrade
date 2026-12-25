import sys


def main():
    n, a, D = map(int, sys.stdin.read().split())
    at = list(range(n))
    lamps = 0
    for _ in range(D):
        at = [a * x % n for x in at]
        lamps += sum(1 for home, x in enumerate(at) if home == x)
    print(lamps % 1000000007)


main()
