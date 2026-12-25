import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit = data[0], data[1]
    felt = []
    for i in range(n):
        t, h = data[2 + i], data[2 + n + i]
        extra = 0
        while h - 60 >= 4:
            h -= 4
            extra += 1
        felt.append(t + extra)
    print(len([f for f in felt if f >= limit]))


main()
