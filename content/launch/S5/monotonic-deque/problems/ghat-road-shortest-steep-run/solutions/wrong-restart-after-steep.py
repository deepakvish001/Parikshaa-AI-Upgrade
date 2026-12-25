import sys


def shortest_steep(h, d):
    best = -1
    l = 0
    hi = lo = h[0]
    for r in range(len(h)):
        hi = max(hi, h[r])
        lo = min(lo, h[r])
        if hi - lo >= d:
            start = r
            a = b = h[r]
            while max(a, h[start]) - min(b, h[start]) < d:
                a = max(a, h[start])
                b = min(b, h[start])
                start -= 1
            if best == -1 or r - start + 1 < best:
                best = r - start + 1
            l = r
            hi = lo = h[r]
    return best


data = sys.stdin.buffer.read().split()
n, d = int(data[0]), int(data[1])
print(shortest_steep([int(v) for v in data[2:2 + n]], d))
