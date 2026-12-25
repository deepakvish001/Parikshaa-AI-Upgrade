import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    year = [next(data) for _ in range(n)]
    for _ in range(q):
        kind, a, b = next(data), next(data), next(data)
        if kind == 1:
            year[a - 1] = b
        else:
            seen = set(year[a - 1:b])
            print(sum(1 for y in seen if y - 1 not in seen))


main()
