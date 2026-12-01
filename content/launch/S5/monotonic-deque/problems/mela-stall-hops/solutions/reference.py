import sys
from collections import deque


def best_walk(a, k, c):
    # best[i] = the best total of a walk whose last stall is i:
    #   best[i] = a[i] + max(0, max over j in i-k .. i-1 of best[j] - c * (i - j)).
    # The 0 means "start the walk here". best[j] - c*(i - j) = (best[j] + c*j) - c*i, so the best j
    # is the one with the largest key best[j] + c*j: a sliding window maximum of keys.
    n = len(a)
    best = [0] * n
    dq = deque()  # indices j in the window; keys best[j] + c*j fall from front to back
    ans = None
    for i in range(n):
        while dq and dq[0] < i - k:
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
