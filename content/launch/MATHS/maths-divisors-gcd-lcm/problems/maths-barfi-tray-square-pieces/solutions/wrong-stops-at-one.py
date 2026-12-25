import sys


def cut_tray(a, b):
    total = 0
    while b > 1:
        total += a // b  # viz: cut
        a, b = b, a % b
    return total, a


def main():
    a, b = map(int, sys.stdin.read().split())
    print(*cut_tray(a, b))


main()
