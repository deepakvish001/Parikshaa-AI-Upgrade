import sys
from collections import deque


def best_walk(a, k, c):
    n = len(a)
    best = [0] * n
    dq = deque()
    ans = None
    for i in range(n):
        while dq and dq[0] < i - k:
            dq.popleft()
        # BUG: no max(0, ...): when an earlier stall is in reach, the walk is forced to come from it,
        # even when its best total is a loss and starting fresh at stall i would be better
        carry = best[dq[0]] + c * dq[0] - c * i if dq else 0
        best[i] = a[i] + carry
        ans = best[i] if ans is None else max(ans, best[i])
        key = best[i] + c * i
        while dq and best[dq[-1]] + c * dq[-1] <= key:
            dq.pop()
        dq.append(i)
    return ans


def main():
    data = sys.stdin.buffer.read().split()
    n, k, c = int(data[0]), int(data[1]), int(data[2])
    a = [int(x) for x in data[3:3 + n]]
    print(best_walk(a, k, c))


main()
