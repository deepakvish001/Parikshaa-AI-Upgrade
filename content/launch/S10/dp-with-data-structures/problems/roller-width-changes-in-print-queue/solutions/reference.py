import sys
from bisect import bisect_left


def best_earning(n, U, D, h, w):
    widths = sorted(set(h))
    m = len(widths)
    low = [-10 ** 18] * (m + 1)
    high = [-10 ** 18] * (m + 1)

    def update(tree, i, value):
        while i <= m:
            if tree[i] < value:
                tree[i] = value
            i += i & -i

    def query(tree, i):
        value = -10 ** 18
        while i:
            if tree[i] > value:
                value = tree[i]
            i -= i & -i
        return value

    answer = 0
    for i in range(n):
        p = bisect_left(widths, h[i]) + 1
        narrower = query(low, p) - U * h[i]
        wider = query(high, m + 1 - p) + D * h[i]
        best = w[i] + max(0, narrower, wider)  # viz: take
        answer = max(answer, best)
        update(low, p, best + U * h[i])
        update(high, m + 1 - p, best - D * h[i])
    return answer


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, U, D = data[0], data[1], data[2]
    print(best_earning(n, U, D, data[3:3 + n], data[3 + n:]))


main()
