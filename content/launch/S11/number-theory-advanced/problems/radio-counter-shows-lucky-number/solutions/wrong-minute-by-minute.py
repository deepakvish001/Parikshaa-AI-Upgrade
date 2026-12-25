import sys


def main():
    m, a, b, N = map(int, sys.stdin.read().split())
    x = 1 % m
    total = 0
    for _ in range(N):
        x = x * a % m
        if x == b:
            total += 1
    print(total)


main()
