import sys


def fewest_porter_trips(n, p):
    # p[i] is the patient in bed i + 1. Return the fewest porter trips.
    if n % 2 == 1:
        return 0
    trips = 0
    for i in range(2, n, 2):
        trips += 1 - p[i] % 2  # viz: bed
    return trips


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(fewest_porter_trips(data[0], data[1:]))


main()
