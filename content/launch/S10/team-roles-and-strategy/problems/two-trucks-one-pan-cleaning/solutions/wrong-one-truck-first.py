import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, s = data[0], data[1], data[2]
    a = list(zip(data[3:3 + n], data[3 + n:3 + 2 * n]))
    b = list(zip(data[3 + 2 * n:3 + 2 * n + m], data[3 + 2 * n + m:]))
    best = -1
    for one, two in ((a, b), (b, a)):
        clock = 0
        good = True
        for d, c in one:
            clock += d
            good = good and clock <= c
        clock += s
        for d, c in two:
            clock += d
            good = good and clock <= c
        if good and (best < 0 or clock < best):
            best = clock
    print(best)


main()
