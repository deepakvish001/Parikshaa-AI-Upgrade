import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    limit, window, q = next(data), next(data), next(data)
    granted = []
    for _ in range(q):
        t, p, k = next(data), next(data), next(data)
        count = 0
        for _ in range(k):
            if sum(w for s, w in granted if t - s < window) + p <= limit:
                granted.append((t, p))
                count += 1
        print(count, sum(w for s, w in granted if t - s < window))


main()
