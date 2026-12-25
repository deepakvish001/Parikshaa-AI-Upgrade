import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    value = [next(data) for _ in range(n)]
    for _ in range(q):
        t, a, b = next(data), next(data), next(data)
        if t == 1:
            value[a - 1] = b
        else:
            top = stops = 0
            for i in range(a - 1, b):
                if value[i] > top:
                    top = value[i]
                    stops += 1
            print(stops)


main()
