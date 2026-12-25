import sys


def fewest_porter_trips(n, p):
    # p[i] is the patient in bed i + 1. Return the fewest porter trips.
    if n % 2 == 1:
        return 0
    trips = 0
    q = list(p)
    while True:
        a = -1
        for i in range(0, n, 2):
            if q[i] % 2 == 0:
                a = i
                break
        if a < 0:
            break
        b = 1
        while q[b] % 2 == 0:
            b += 2
        q[a], q[b] = q[b], q[a]
        trips += 1
    return trips


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(fewest_porter_trips(data[0], data[1:]))


main()
