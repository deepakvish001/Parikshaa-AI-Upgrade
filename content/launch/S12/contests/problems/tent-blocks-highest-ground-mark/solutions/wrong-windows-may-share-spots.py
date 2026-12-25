import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, w, q = data[:3]
    height = data[3:n + 3]
    low = [min(height[p:p + w]) for p in range(n - w + 1)]
    for i in range(q):
        l, r, k = data[n + 3 + 3 * i: n + 6 + 3 * i]
        if k * w > r - l + 1:
            print(-1)
            continue
        part = sorted(low[l - 1:r - w + 1], reverse=True)
        print(part[k - 1] if len(part) >= k else -1)


main()
