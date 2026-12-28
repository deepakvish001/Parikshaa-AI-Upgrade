import sys
import bisect
import numpy as np


def tray_report(arrive, cups, patience, trip):
    times = arrive.tolist()
    n = len(times)
    leave = np.zeros(n, dtype=np.int64)
    first, back, trips = 0, 0, 0
    while first < n:
        go = times[first] + patience
        if first + cups <= n:
            go = min(go, times[first + cups - 1])
        go = max(go, back)
        end = max(first + 1, min(first + cups, bisect.bisect_left(times, go)))
        leave[first:end] = go
        first, back, trips = end, go + trip, trips + 1
    waits = np.sort(leave - arrive)
    half = waits[(50 * n + 99) // 100 - 1]
    slow = waits[(95 * n + 99) // 100 - 1]
    return int(half), int(slow), n / (trips * cups)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, cups, patience, trip = (int(v) for v in data[at:at + 4])
        at += 4
        half, slow, fill = tray_report(data[at:at + n], cups, patience, trip)
        at += n
        print("%d %d %.6f" % (half, slow, fill))


main()
