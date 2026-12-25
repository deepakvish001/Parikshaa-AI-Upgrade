import sys


def count_steady(v, d):
    total = 0
    left = 0
    hi = lo = v[0]
    for r, x in enumerate(v):
        hi = max(hi, x)
        lo = min(lo, x)
        if hi - lo > d:
            left = r
            hi = lo = x
        total += r - left + 1
    return total


data = sys.stdin.buffer.read().split()
n, d = int(data[0]), int(data[1])
print(count_steady([int(x) for x in data[2:2 + n]], d))
