import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    t = [next(data) for _ in range(n)]
    for _ in range(q):
        kind = next(data)
        if kind == 3:
            p, k = next(data), next(data)
            found = -1
            for i in range(p - 1, n):
                if t[i] >= k:
                    found = i + 1
                    break
            print(found)
        else:
            l, r, v = next(data), next(data), next(data)
            for i in range(l - 1, r):
                if kind == 1:
                    t[i] += v
                else:
                    t[i] = max(t[i] - v, 0)


main()
