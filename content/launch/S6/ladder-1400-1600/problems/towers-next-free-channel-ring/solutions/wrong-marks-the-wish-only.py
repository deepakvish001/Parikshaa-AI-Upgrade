import sys


def give_channels(n, wishes):
    look = list(range(n + 1))
    given = []
    for x in wishes:
        c = x
        while look[c] != c:
            look[c] = look[look[c]]
            c = look[c]
        given.append(c)  # viz: take
        look[x] = c % n + 1
    return given


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*give_channels(data[0], data[2:2 + data[1]]))


main()
