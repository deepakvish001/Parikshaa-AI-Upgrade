import sys


def trips_in_week(trips, w):
    # Week w (counted from 0) is days 7w .. 7w + 6. The last week may be short.
    n = len(trips)
    start = 7 * w
    end = start + 7
    if end > n:
        end = n
    s = 0
    for i in range(start, end):
        s += trips[i]
    return s


def cheapest_total(trips, c, p):
    weeks = (len(trips) + 6) // 7
    total = 0
    for w in range(weeks):
        wt = trips_in_week(trips, w)  # viz: week
        ticket = c * wt
        best = ticket if ticket <= p else p
        total += best  # viz: add
    return total


def pass_weeks(trips, c, p):
    # A week uses a pass only when the pass is strictly cheaper than the tickets.
    weeks = (len(trips) + 6) // 7
    count = 0
    for w in range(weeks):
        if p < c * trips_in_week(trips, w):
            count += 1
    return count


def main():
    data = sys.stdin.buffer.read().split()
    n, c, p = int(data[0]), int(data[1]), int(data[2])
    trips = [int(x) for x in data[3:3 + n]]
    total = cheapest_total(trips, c, p)
    passes = pass_weeks(trips, c, p)
    sys.stdout.write(f"{total} {passes}\n")


main()
