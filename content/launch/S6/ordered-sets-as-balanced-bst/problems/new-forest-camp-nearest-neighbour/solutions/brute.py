import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    spots = data[1:]
    out = []
    for i, x in enumerate(spots):
        out.append(min((abs(x - y) for y in spots[:i]), default=-1))
    print(*out)


main()
