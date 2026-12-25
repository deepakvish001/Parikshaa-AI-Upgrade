import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    at, out = 0, []
    for v in data[2:2 + m]:
        seat = v % n
        choices = [seat - at - n, seat - at, seat - at + n]
        out.append(min(choices, key=lambda s: (abs(s), s < 0)))
        at = seat
    print(*out)


main()
