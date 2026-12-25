import sys
from collections import deque


def best_walk(a, k, c):
    n = len(a)
    best = [0] * n
    dq = deque()  # indices j in the window; keys best[j] + c*j fall from front to back
    ans = None
    for i in range(n):
        while dq and dq[0] <= i - k:
            dq.popleft()  # more than k stalls back: the little sister will not walk that far
        carry = 0
        if dq:
            carry = max(0, best[dq[0]] + c * dq[0] - c * i)
        best[i] = a[i] + carry
        ans = best[i] if ans is None else max(ans, best[i])  # viz: stall
        key = best[i] + c * i
        while dq and best[dq[-1]] + c * dq[-1] <= key:
            dq.pop()  # older and not a better key: it can never be the best j again
        dq.append(i)
    return ans


def main():
    data = sys.stdin.buffer.read().split()
    n, k, c = int(data[0]), int(data[1]), int(data[2])
    a = [int(x) for x in data[3:3 + n]]
    print(best_walk(a, k, c))


main()
