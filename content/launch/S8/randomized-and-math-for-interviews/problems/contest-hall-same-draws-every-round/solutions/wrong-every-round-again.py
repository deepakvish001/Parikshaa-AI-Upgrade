import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, rounds = data[0], data[1]
    draws = data[2:]
    seat = list(range(n + 1))
    for _ in range(rounds):
        at = 0
        for i in range(n, 1, -1):
            j = draws[at]
            seat[i], seat[j] = seat[j], seat[i]
            at += 1
    print(*seat[1:])


main()
