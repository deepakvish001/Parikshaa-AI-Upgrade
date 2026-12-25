import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    left = [next(data) for _ in range(n)]
    trips = [(next(data), next(data), next(data)) for _ in range(q)]
    if all(x == 0 for x in left):
        print(0)
        return
    for k, (l, r, v) in enumerate(trips, 1):
        for i in range(l - 1, r):
            left[i] = left[i] - v if left[i] > v else 0
        if all(x == 0 for x in left):
            print(k)
            return
    print(-1)


main()
