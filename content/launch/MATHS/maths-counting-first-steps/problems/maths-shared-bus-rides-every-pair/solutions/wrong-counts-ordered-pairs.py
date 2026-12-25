import sys


def shared_rides(b, rides):
    # rides holds the bus numbers of all students' lists, one after another. Return the sum over pairs.
    riders = [0] * (b + 1)
    total = 0
    for bus in rides:
        riders[bus] += 1
    for r in riders:
        total += r * (r - 1)
    return total


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, b = data[0], data[1]
    rides = []
    at = 2
    for _ in range(n):
        t = data[at]
        rides.extend(data[at + 1:at + 1 + t])
        at += t + 1
    print(shared_rides(b, rides))


main()
