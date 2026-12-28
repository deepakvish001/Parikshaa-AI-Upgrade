import sys
import numpy as np


def finish_times(arrival, b, w, a, c):
    n = len(arrival)
    finish = np.zeros(n, dtype=np.int64)
    first = 0
    free = 0
    while first < n:
        ready = max(free, int(arrival[first])) + w
        if first + b <= n:
            ready = min(ready, int(arrival[first + b - 1]))
        leave = max(free, ready)
        end = min(first + b, int(np.searchsorted(arrival, leave, side="right")))
        free = leave + a + c * (end - first)
        finish[first:end] = free
        first = end
    return finish


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, b, w, a, c = (int(x) for x in data[at:at + 5])
        at += 5
        arrival = data[at:at + n].copy()
        at += n
        print(" ".join(map(str, finish_times(arrival, b, w, a, c).tolist())))


main()
