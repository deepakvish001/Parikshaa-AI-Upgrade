import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    w, h, k = data[:3]
    traps = {(data[3 + 2 * i], data[4 + 2 * i]) for i in range(k)}
    M = 1000000007
    none = [0] * (w + 1)
    one = [0] * (w + 1)
    for y in range(h + 1):
        for x in range(w + 1):
            a = 1 if x == 0 and y == 0 else none[x]
            b = one[x]
            if x > 0:
                a += none[x - 1]
                b += one[x - 1]
            if (x, y) in traps:
                a, b = 0, a
            none[x] = a % M
            one[x] = b % M
    print((none[w] + one[w]) % M)


main()
