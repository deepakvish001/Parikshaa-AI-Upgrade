import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q, C = next(data), next(data), next(data)
    a = [next(data) for _ in range(n)]
    for _ in range(q):
        if next(data) == 1:
            i, v = next(data), next(data)
            a[i - 1] = v
        else:
            l, r, x = next(data), next(data), next(data)
            for s in range(l - 1, r):
                x = min(x + a[s], C)
                if x <= 0:
                    x = -(s + 1)
                    break
            print(x)


main()
