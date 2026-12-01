import sys
from itertools import combinations


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    s = [int(x) for x in data[2:2 + n]]
    pre = [0]
    for v in s:
        pre.append(pre[-1] + v)
    # Try every way to choose the k cut places among the n - 1 gaps between pieces.
    best = 0
    for cuts in combinations(range(1, n), k):
        c = (0,) + cuts + (n,)
        best = max(best, min(pre[c[i + 1]] - pre[c[i]] for i in range(k + 1)))
    print(best)


main()
