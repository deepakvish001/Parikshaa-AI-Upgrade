import sys
from collections import deque


def best_trade(p, k):
    n = len(p)
    dq = deque()
    best = 0  # BUG: when every trade is a loss, the best profit is negative, not 0
    for j in range(1, n):
        i = j - 1
        while dq and p[dq[-1]] >= p[i]:
            dq.pop()
        dq.append(i)
        while dq[0] < j - k:
            dq.popleft()
        best = max(best, p[j] - p[dq[0]])
    return best


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        p = [int(v) for v in data[pos:pos + n]]
        pos += n
        out.append(str(best_trade(p, k)))
    sys.stdout.write("\n".join(out) + "\n")


main()
