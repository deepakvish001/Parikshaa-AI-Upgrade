import sys


def cheapest_trip(c, k):
    total = 0
    low = 0
    for t in range(len(c)):
        if c[t] <= c[low] or t - low >= k:
            low = t
        total += c[low]
    return total


data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
print(cheapest_trip([int(v) for v in data[2:2 + n]], k))
