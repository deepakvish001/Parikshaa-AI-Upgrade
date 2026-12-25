import sys


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    a = [next(data) for _ in range(n)]
    for _ in range(q):
        l, k = next(data), next(data)
        times = {}
        found = -1
        left = k
        for i in range(l - 1, n):
            times[a[i]] = times.get(a[i], 0) + 1
            if times[a[i]] == 2:
                left -= 1
                if left == 0:
                    found = i + 1
                    break
        print(found)


main()
