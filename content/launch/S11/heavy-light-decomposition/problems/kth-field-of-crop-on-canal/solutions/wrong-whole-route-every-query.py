import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    up = [0, 0] + [next(data) for _ in range(n - 1)]
    crop = [0] + [next(data) for _ in range(n)]
    for _ in range(q):
        a, b, c, k = [next(data) for _ in range(4)]
        first = []
        while a:
            first.append(a)
            a = up[a]
        second = []
        while b not in first:
            second.append(b)
            b = up[b]
        route = first[:first.index(b) + 1] + second[::-1]
        good = [g for g in route if crop[g] == c]
        print(good[k - 1] if k <= len(good) else -1)


main()
