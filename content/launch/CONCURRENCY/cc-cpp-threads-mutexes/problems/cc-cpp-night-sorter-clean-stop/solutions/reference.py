import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(d[0]):
        k, m = d[at], d[at + 1]
        at += 2
        letters = d[at:at + m]
        at += m
        print(len(letters), sum(letters), min(k, m), 0)


main()
