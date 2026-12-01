import sys
from bisect import bisect_right

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    p = sorted(int(x) for x in data[2:2 + n])
    # pre[k] = cost of the k cheapest items; pre[0] = 0, and pre only grows.
    pre = [0] * (n + 1)
    for k in range(1, n + 1):
        pre[k] = pre[k - 1] + p[k - 1]                                         # viz: build
    for j in range(q):
        b = int(data[2 + n + j])
        # The largest k with pre[k] <= b: 1 less than the first index with pre > b.
        k = bisect_right(pre, b) - 1
        out.append(str(k))                                                     # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
