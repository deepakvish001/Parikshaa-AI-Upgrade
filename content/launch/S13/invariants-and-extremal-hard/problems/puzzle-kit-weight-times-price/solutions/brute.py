import sys
from itertools import combinations


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k, p, q = data[:4]
    a, b = data[4:4 + n], data[4 + n:]
    best = None
    for kit in combinations(range(n), k):
        bill = (p + sum(a[i] for i in kit)) * (q + sum(b[i] for i in kit))
        if best is None or bill < best:
            best = bill
    print(best)


main()
