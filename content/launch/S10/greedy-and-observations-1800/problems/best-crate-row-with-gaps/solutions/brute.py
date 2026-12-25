import sys
from itertools import combinations


def main():
    v = list(map(int, sys.stdin.read().split()))
    n, k = v[0], v[1]
    a, d = v[2:2 + n], v[2 + n:2 + 2 * n]
    best = None
    for pick in combinations(range(n), k):
        if all(pick[t + 1] >= pick[t] + d[pick[t]] for t in range(k - 1)):
            row = [a[i] for i in pick]
            if best is None or row > best:
                best = row
    print(-1 if best is None else " ".join(map(str, best)))


main()
