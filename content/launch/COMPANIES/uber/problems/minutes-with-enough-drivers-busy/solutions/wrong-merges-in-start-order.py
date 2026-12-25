import sys


def busy_minutes(n, k, driver, start, end):
    # Ride i is driver[i] during [start[i], end[i]). Return (total, longest).
    events = []
    rides = sorted(zip(driver, start, end), key=lambda ride: ride[1])
    i = 0
    while i < n:
        d, left, right = rides[i]
        i += 1
        while i < n and rides[i][0] == d and rides[i][1] <= right:
            right = max(right, rides[i][2])
            i += 1
        events.append((left, 1))
        events.append((right, -1))
    events.sort()
    total = best = run = count = last = 0
    for j, (time, change) in enumerate(events):
        if time > last:
            if count >= k:
                total += time - last
                run += time - last
                best = max(best, run)
            else:
                run = 0
            last = time
        count += change  # viz: step
    return total, best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    print(*busy_minutes(n, k, data[2::3], data[3::3], data[4::3]))


main()
