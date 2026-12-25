import sys
from bisect import bisect_left


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    q = data[1]
    pairs = sorted((data[2 * i + 2], data[2 * i + 3]) for i in range(n))
    ids = [p[0] for p in pairs]
    for want in data[2 * n + 2:2 * n + 2 + q]:
        at = bisect_left(ids, want)
        if at < n and ids[at] == want:
            print(pairs[at][1], at + 1)
        else:
            print("none")


main()
