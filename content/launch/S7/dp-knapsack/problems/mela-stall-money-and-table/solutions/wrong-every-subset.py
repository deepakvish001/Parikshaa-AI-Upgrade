import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, M, S = data[0], data[1], data[2]

    def go(i, money, room):
        if i == n:
            return 0
        c, a, g = data[3 + 3 * i: 6 + 3 * i]
        best = go(i + 1, money, room)
        if c <= money and a <= room:
            best = max(best, g + go(i + 1, money - c, room - a))
        return best

    print(go(0, M, S))


main()
