import sys


def main():
    a, m, c, last = map(int, sys.stdin.read().split())
    v = 1 % m
    count = 0
    for n in range(1, last + 1):
        v = v * a % m
        if v == (n + c) % m:
            count += 1
    print(count)


main()
