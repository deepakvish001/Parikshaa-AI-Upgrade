import sys


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    y = [next(data) for _ in range(n)]
    for _ in range(q):
        p, year, k = next(data), next(data), next(data)
        far = sorted(abs(i + 1 - p) for i in range(n) if y[i] <= year)
        print(far[k - 1] if len(far) >= k else -1)


main()
