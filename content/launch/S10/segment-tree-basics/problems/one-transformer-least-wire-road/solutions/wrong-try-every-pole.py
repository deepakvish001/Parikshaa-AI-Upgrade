import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    x = [next(data) for _ in range(n)]
    w = [next(data) for _ in range(n)]
    for _ in range(q):
        t, a, b = next(data), next(data), next(data)
        if t == 1:
            w[a - 1] = b
            continue
        print(min(sum(w[i] * abs(x[i] - x[p]) for i in range(a - 1, b)) for p in range(a - 1, b)))


main()
