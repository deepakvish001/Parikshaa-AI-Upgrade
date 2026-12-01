import sys
from collections import deque


def window_peaks(u, k):
    # peaks[j] = the peak hour (0-based index) of hours j .. j + k - 1: the highest usage, the earliest on ties.
    # dq keeps hour indices whose usage never rises from front to back. Equal usage stays, the older one
    # in front, so the front is the earliest highest hour of the window.
    peaks = []
    dq = deque()
    for i in range(len(u)):
        while dq and u[dq[-1]] < u[i]:
            dq.pop()  # strictly lower: it can never be a peak again
        dq.append(i)  # viz: push
        if dq[0] <= i - k:
            dq.popleft()  # the front hour has left the window
        if i >= k - 1:
            peaks.append(dq[0])  # viz: window
    return peaks


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    u = [int(v) for v in data[2:2 + n]]
    peaks = window_peaks(u, k)
    hours = []
    for p in peaks:
        # The peak index never goes back, so equal hours come one after another.
        if not hours or hours[-1] != p + 1:
            hours.append(p + 1)
    sys.stdout.write(str(len(hours)) + "\n" + " ".join(map(str, hours)) + "\n")


main()
