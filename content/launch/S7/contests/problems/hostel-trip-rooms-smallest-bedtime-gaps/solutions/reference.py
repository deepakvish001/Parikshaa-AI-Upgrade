import sys


def trip_rooms(a):
    # a[i] is the sleeping time of the student at place i. Return the smallest total, or -1.
    n = len(a)
    far = 10 ** 18
    best = [far] * (n + 1)
    best[0] = 0
    for i in range(2, n + 1):
        x, y = a[i - 1], a[i - 2]
        best[i] = best[i - 2] + abs(x - y)  # viz: pair
        if i >= 3:
            z = a[i - 3]
            best[i] = min(best[i], best[i - 3] + max(x, y, z) - min(x, y, z))  # viz: room
    return best[n] if best[n] < far else -1


def main():
    data = sys.stdin.read().split()
    a = [int(x) for x in data[1:]]
    print(trip_rooms(a))


main()
