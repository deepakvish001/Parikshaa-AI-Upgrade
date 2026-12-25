import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    k, r = d[0], d[1]
    total = sum(d[2:2 + k])
    for i in range(1, r + 1):
        print(total + k * i)


main()
