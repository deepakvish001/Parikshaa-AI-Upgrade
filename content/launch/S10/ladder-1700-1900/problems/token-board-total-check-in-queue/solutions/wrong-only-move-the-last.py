import sys


def main():
    n, s = map(int, sys.stdin.read().split())
    for place in range(n, 0, -1):
        if place * (place - 1) // 2 + n * (n - place + 1) == s:
            print(*(list(range(1, place)) + [n] + list(range(place, n))))
            return
    print(-1)


main()
