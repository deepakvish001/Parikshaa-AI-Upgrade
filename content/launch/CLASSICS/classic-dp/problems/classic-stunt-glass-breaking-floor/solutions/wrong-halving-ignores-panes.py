import sys


def main():
    k, n = map(int, sys.stdin.read().split())
    print(n if k == 1 else n.bit_length())


main()
