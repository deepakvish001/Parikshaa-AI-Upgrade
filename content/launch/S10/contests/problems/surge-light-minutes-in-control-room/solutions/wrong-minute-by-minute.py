import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, w, k = data[:3]
    times = data[3:]
    total = stretches = 0
    before = False
    first = last = 0
    for m in range(0, times[-1] + w + 1):
        while last < n and times[last] <= m:
            last += 1
        while first < last and times[first] <= m - w:
            first += 1
        on = last - first >= k
        if on:
            total += 1
            if not before:
                stretches += 1
        before = on
    print(total, stretches)


main()
