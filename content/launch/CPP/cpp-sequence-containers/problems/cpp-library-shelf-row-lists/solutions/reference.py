import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    rows = {i: [] for i in range(1, n + 1)}
    for _ in range(q):
        kind, r = next(data), next(data)
        if kind == 1:
            rows[r].append(next(data))
        elif kind == 2:
            if rows[r]:
                rows[r].pop()
        elif kind == 3:
            c = next(data)
            print(rows[r][c - 1] if c <= len(rows[r]) else -1)
        else:
            b = next(data)
            if r != b:
                rows[b] += rows[r]
                rows[r] = []
    for i in range(1, n + 1):
        print(len(rows[i]), *rows[i])


main()
