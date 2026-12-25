import sys


def rooms_needed(n, k, a):
    # a has the students of the n wings. Return (rooms, empty beds).
    rooms = 0
    students = 0
    for i in range(n):
        rooms += (a[i] + k - 1) // k  # viz: wing
        students += a[i]
    rooms = (students + k - 1) // k
    return rooms, rooms * k - students


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    print(*rooms_needed(n, k, a))


main()
