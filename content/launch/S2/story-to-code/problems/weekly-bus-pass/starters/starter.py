import sys


def trips_in_week(trips, w):
    # Return the trips of week w (counted from 0): days 7w .. 7w + 6. The last week may be short.
    # TODO: your code here
    return 0


def cheapest_total(trips, c, p):
    # Return the smallest total cost: for each week, the cheaper of tickets (c per trip) and the pass (p).
    # TODO: your code here
    return 0


def pass_weeks(trips, c, p):
    # Return how many weeks use a pass (only when the pass is strictly cheaper).
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n, c, p = int(data[0]), int(data[1]), int(data[2])
    trips = [int(x) for x in data[3:3 + n]]
    total = cheapest_total(trips, c, p)
    passes = pass_weeks(trips, c, p)
    sys.stdout.write(f"{total} {passes}\n")


main()
