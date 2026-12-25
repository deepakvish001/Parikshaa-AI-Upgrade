import sys


def max_stored(k, parcels, lockers):
    stored = 0
    waiting = 0
    for i in range(k):
        old = min(waiting, lockers[i])
        own = min(parcels[i], lockers[i] - old)  # viz: size
        stored += old + own
        waiting += parcels[i] - own - old
    return stored


def main():
    data = list(map(int, sys.stdin.read().split()))
    k = data[0]
    parcels = data[1:1 + k]
    lockers = data[1 + k:1 + 2 * k]
    print(max_stored(k, parcels, lockers))


main()
