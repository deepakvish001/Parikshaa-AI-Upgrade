import sys
from collections import deque


def window_mins(s, k):
    # mins[j] = the lowest score in matches j .. j + k - 1 (0-based).
    # dq keeps match indices whose scores rise from front to back; the front is the window's lowest.
    mins = []
    dq = deque()
    for i in range(len(s)):
        while dq and s[dq[-1]] >= s[i]:
            dq.pop()  # an older score that is not lower can never be the lowest again
        dq.append(i)  # viz: push
        if dq[0] <= i - k:
            dq.popleft()  # the front match has left the window
        if i >= k - 1:
            mins.append(s[dq[0]])  # viz: window
    return mins


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    s = [int(v) for v in data[2:2 + n]]
    mins = window_mins(s, k)
    best, start = -1, 0
    for j in range(len(mins)):
        if mins[j] > best:  # strict: on a tie the earlier stretch stays
            best, start = mins[j], j
    print(best, start + 1)


main()
