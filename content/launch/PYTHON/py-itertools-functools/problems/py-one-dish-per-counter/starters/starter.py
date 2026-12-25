import sys


def best_plate(counters, money):
    # TODO: return (count, total, plate)
    return (0, -1, ())


def main():
    k, money = map(int, sys.stdin.readline().split())
    counters = []
    for _ in range(k):
        counters.append(list(map(int, sys.stdin.readline().split()))[1:])
    count, total, plate = best_plate(counters, money)
    print(count)
    if count:
        print(total)
        print(*plate)


main()
