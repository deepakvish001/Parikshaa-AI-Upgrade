import sys


def main():
    s = sys.stdin.read().strip()
    odd = sum(s.count(c) % 2 for c in set(s))
    print(max(0, odd - 1))


main()
