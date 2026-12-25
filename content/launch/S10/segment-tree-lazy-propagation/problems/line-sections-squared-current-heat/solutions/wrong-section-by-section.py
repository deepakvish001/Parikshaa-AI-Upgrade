import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    res = [next(data) for _ in range(n)]
    cur = [next(data) for _ in range(n)]
    for _ in range(q):
        t, l, r = next(data), next(data), next(data)
        if t == 1:
            x = next(data)
            for i in range(l - 1, r):
                cur[i] += x
        else:
            total = 0
            for i in range(l - 1, r):
                total += res[i] * cur[i] * cur[i]
            print(total)


main()
