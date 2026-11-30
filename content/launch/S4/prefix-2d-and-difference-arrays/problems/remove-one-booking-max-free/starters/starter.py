import sys


def main():
    data = sys.stdin.buffer.read().split()
    D, n = int(data[0]), int(data[1])
    L = [int(v) for v in data[2::2]]   # booking k covers days L[k]..R[k]
    R = [int(v) for v in data[3::2]]
    # TODO: count how many bookings cover each day
    # TODO: find the booking whose cancel frees the fewest days
    best = 0   # TODO: the most days that stay booked
    print(best)


main()
