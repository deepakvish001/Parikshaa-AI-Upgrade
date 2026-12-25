import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, t = data[0], data[1]
    d = data[2:]
    i = 0
    while t > d[i]:
        t -= d[i]
        i = (i + 1) % n
    print(i + 1)


main()
