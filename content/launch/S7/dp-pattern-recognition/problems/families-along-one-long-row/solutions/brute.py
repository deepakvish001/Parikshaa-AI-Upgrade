import sys
from itertools import combinations


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    family = data[2:2 + m]
    want = data[2 + m:2 + 2 * m]
    best = -1
    for chairs in combinations(range(1, n + 1), m):
        ok = True
        for i in range(1, m):
            if family[i] == family[i - 1]:
                ok = ok and chairs[i] == chairs[i - 1] + 1
            else:
                ok = ok and chairs[i] >= chairs[i - 1] + 2
        if ok:
            total = sum(abs(c - w) for c, w in zip(chairs, want))
            if best < 0 or total < best:
                best = total
    print(best)


main()
