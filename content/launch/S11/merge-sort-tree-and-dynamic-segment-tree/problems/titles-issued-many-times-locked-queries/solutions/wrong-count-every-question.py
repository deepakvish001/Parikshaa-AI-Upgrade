import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q, m = next(data), next(data), next(data)
    titles = [next(data) for _ in range(n)]
    last = 0
    for _ in range(q):
        l, r = next(data) ^ last, next(data) ^ last
        seen = {}
        for t in titles[l - 1:r]:
            seen[t] = seen.get(t, 0) + 1
        last = sum(1 for c in seen.values() if c >= m)
        print(last)


main()
