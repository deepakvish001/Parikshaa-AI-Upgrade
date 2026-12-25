import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, B, R = data[:3]
    d = data[3:]

    def state(upto):
        charge, stops, done = B, 0, 0
        for x in d[:upto]:
            if B - x >= R:
                if charge - x < R:
                    stops, charge = stops + 1, B
                charge, done = charge - x, done + 1
        return stops, done, charge

    for i in range(n):
        state(i)
    print(*state(n))


main()
