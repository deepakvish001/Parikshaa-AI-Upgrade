import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, B = data[0], data[1]
    sets = [(0, 0)]
    for i in range(n):
        c, j = data[2 + 2 * i], data[3 + 2 * i]
        sets += [(a + c, b + j) for a, b in sets if a + c <= B]
    print(max([b for a, b in sets if a == B], default=-1))


main()
