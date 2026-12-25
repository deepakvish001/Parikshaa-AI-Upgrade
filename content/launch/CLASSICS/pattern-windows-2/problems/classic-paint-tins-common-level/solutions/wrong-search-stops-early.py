import sys
from bisect import bisect_right


def level_steps(a, queries):
    # Return a list with the total steps for every query.
    b = sorted(a)
    n = len(b)
    pre = [0] * (n + 1)
    for i in range(n):
        pre[i + 1] = pre[i] + b[i]
    out = []
    for x in queries:
        k = bisect_right(b, x, 0, n - 1)
        low = x * k - pre[k]
        high = pre[n] - pre[k] - x * (n - k)
        out.append(low + high)  # viz: ask
    return out


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    queries = [int(v) for v in data[2 + n:2 + n + q]]
    print(*level_steps(a, queries), sep="\n")


main()
