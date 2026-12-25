import sys


def best_trade(p, k):
    low = 0
    best = None
    for j in range(1, len(p)):
        if p[j - 1] <= p[low] or j - low > k:
            low = j - 1
        profit = p[j] - p[low]
        best = profit if best is None else max(best, profit)
    return best


data = sys.stdin.buffer.read().split()
pos = 1
for _ in range(int(data[0])):
    n, k = int(data[pos]), int(data[pos + 1])
    pos += 2
    print(best_trade([int(v) for v in data[pos:pos + n]], k))
    pos += n
