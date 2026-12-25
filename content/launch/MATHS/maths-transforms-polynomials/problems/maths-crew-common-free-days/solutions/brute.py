import sys
from itertools import combinations


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, n, k = data[:3]
    free = data[3:3 + n]
    senior = data[3 + n:3 + 2 * n]
    res = [0] * (m + 1)
    for crew in combinations(range(n), k):
        if any(senior[i] for i in crew):
            common = (1 << m) - 1
            for i in crew:
                common &= free[i]
            res[bin(common).count("1")] += 1
    print(*[v % 998244353 for v in res])


main()
