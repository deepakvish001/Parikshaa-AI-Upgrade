import sys
from collections import deque


def best_pair(x, h, k):
    # Score of i < j is (h[i] - x[i]) + (h[j] + x[j]), allowed when x[j] - x[i] <= k.
    # For each j we need the largest h[i] - x[i] over the hoardings i in the window behind it.
    # dq holds indexes i with x[i] >= x[j] - k, and their values h[i] - x[i] strictly fall
    # from the front to the back, so the front is the best partner.
    dq = deque()
    best = None
    for j in range(len(x)):
        while dq and x[dq[0]] < x[j] - k:
            dq.popleft()  # viz: drop
        if dq:
            i = dq[0]
            score = h[i] - x[i] + h[j] + x[j]
            if best is None or score > best:
                best = score  # viz: score
        # j becomes a partner for later hoardings; it hides every earlier one that is no better.
        while dq and h[dq[-1]] - x[dq[-1]] <= h[j] - x[j]:
            dq.pop()
        dq.append(j)  # viz: push
    return best


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    x = [int(v) for v in data[2:2 + n]]
    h = [int(v) for v in data[2 + n:2 + 2 * n]]
    best = best_pair(x, h, k)
    sys.stdout.write(("NO PAIR" if best is None else str(best)) + "\n")


main()
