import sys
from bisect import bisect_left


def two_bundles(c, queries):
    # Return a list with the answer (or -1) for every m in queries.
    c = sorted(c)
    k = len(c)
    prefix = [0] * (k + 1)
    for i in range(k):
        prefix[i + 1] = prefix[i] + c[i]
    answer = []
    for m in queries:
        if k < 2 or c[k - 2] < m:
            answer.append(-1)  # viz: no
            continue
        small = bisect_left(c, m - 1)
        others = prefix[small] + (k - small) * (m - 1)  # viz: sum
        answer.append(others - (m - 1) + c[k - 1] + 1)  # viz: put
    return answer


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    k = data[0]
    print(*two_bundles(data[2:2 + k], data[2 + k:]))


main()
