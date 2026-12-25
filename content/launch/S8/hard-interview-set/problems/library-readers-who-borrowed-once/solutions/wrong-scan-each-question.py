import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[:2]
    ids = d[2:n + 2]
    for i in range(q):
        l, r = d[n + 2 + 2 * i], d[n + 3 + 2 * i]
        seen = {}
        for x in ids[l - 1:r]:
            seen[x] = seen.get(x, 0) + 1
        print(sum(1 for c in seen.values() if c == 1))


main()
