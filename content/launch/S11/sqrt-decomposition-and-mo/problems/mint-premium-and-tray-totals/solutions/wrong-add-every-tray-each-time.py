import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    value = [next(data) for _ in range(n)]
    mint = [next(data) for _ in range(n)]
    for _ in range(q):
        t, a, b = next(data), next(data), next(data)
        if t == 1:
            for i in range(n):
                if mint[i] == a:
                    value[i] += b
        else:
            total = 0
            for i in range(a - 1, b):
                total += value[i]
            print(total)


main()
