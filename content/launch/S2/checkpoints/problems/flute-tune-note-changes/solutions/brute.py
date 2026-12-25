import sys


def main():
    s = sys.stdin.read().split()[0]
    pairs = list(zip(s, s[1:]))
    print(len([1 for a, b in pairs if a != b]))


main()
