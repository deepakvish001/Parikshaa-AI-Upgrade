import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, p = data[:3]
    cars = list(zip(data[3::2], data[4::2]))
    from itertools import combinations
    teams = list(combinations(cars, m))
    minute = 1
    while True:
        for team in teams:
            if sum(c * (minute // t) for c, t in team) >= p:
                print(minute)
                return
        minute += 1


main()
