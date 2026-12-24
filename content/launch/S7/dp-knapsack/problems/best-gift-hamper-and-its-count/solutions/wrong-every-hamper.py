import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, B = data[0], data[1]
    top, number = 0, 0

    def go(i, money, got):
        nonlocal top, number
        if i == n:
            if got > top:
                top, number = got, 1
            elif got == top:
                number += 1
            return
        p, c = data[2 + 2 * i], data[3 + 2 * i]
        go(i + 1, money, got)
        if money + p <= B:
            go(i + 1, money + p, got + c)

    go(0, 0, 0)
    print(top, number % 1000000007)


main()
