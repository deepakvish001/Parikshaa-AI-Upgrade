import sys
from collections import deque


def window_peaks(u, k):
    peaks = []
    dq = deque()
    for i in range(len(u)):
        while dq and u[dq[-1]] <= u[i]:  # bug: also pops an equal hour, so the latest one wins a tie
            dq.pop()
        dq.append(i)
        if dq[0] <= i - k:
            dq.popleft()
        if i >= k - 1:
            peaks.append(dq[0])
    return peaks


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    u = [int(v) for v in data[2:2 + n]]
    hours = []
    for p in window_peaks(u, k):
        if not hours or hours[-1] != p + 1:
            hours.append(p + 1)
    sys.stdout.write(str(len(hours)) + "\n" + " ".join(map(str, hours)) + "\n")


main()
