import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, T, d = data[0], data[1], data[2]
    people = [data[3 + 3 * i: 6 + 3 * i] for i in range(n)]
    best, when = -1, 0
    for t in range(0, T - d + 1):
        served = 0
        for l, r, p in people:
            run = longest = 0
            for minute in range(l, r):
                if t <= minute < t + d:
                    run = 0
                else:
                    run += 1
                    longest = max(longest, run)
            if longest >= p:
                served += 1
        if served > best:
            best, when = served, t
    print(best, when)


main()
