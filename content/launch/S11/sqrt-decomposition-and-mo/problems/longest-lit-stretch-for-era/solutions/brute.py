import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    year = [next(data) for _ in range(n)]
    for _ in range(q):
        x, y = next(data), next(data)
        best = run = 0
        for v in year:
            run = run + 1 if x <= v <= y else 0
            if run > best:
                best = run
        print(best)


main()
