import sys
from collections import deque


def best_trade(p, k):
    # Buy on day i, sell on day j, with 1 <= j - i <= k. For each sell day j we need the cheapest
    # price among the buy days j - k .. j - 1: a sliding window minimum, kept in a deque of indices
    # whose prices rise from front to back.
    n = len(p)
    dq = deque()
    best = None
    for j in range(1, n):
        i = j - 1  # day j - 1 becomes a possible buy day for j
        while dq and p[dq[-1]] >= p[i]:
            dq.pop()  # an older day that is not cheaper can never be the cheapest again
        dq.append(i)
        while dq[0] < j - k:
            dq.popleft()  # too old: the khoya would spoil before day j
        buy = p[dq[0]]
        profit = p[j] - buy
        best = profit if best is None else max(best, profit)  # viz: trade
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
