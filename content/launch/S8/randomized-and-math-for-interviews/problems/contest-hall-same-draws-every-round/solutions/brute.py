import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, rounds = data[0], data[1]
    draws = data[2:]
    start = list(range(1, n + 1))

    def reshuffle(seat):
        at = 0
        for i in range(n, 1, -1):
            j = draws[at]
            seat[i - 1], seat[j - 1] = seat[j - 1], seat[i - 1]
            at += 1

    period, seat = 0, start[:]
    while period < rounds:
        reshuffle(seat)
        period += 1
        if seat == start:
            break
    if period and seat == start:
        for _ in range(rounds % period):
            reshuffle(seat)
    print(*seat)


main()
