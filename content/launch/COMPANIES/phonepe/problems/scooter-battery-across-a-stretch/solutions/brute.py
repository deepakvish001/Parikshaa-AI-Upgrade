import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q, cap = next(data), next(data), next(data)
    v = [next(data) for _ in range(n)]
    for _ in range(q):
        if next(data) == 1:
            i, x = next(data), next(data)
            v[i - 1] = x
        else:
            l, r, level = next(data), next(data), next(data)
            for piece in v[l - 1:r]:
                level = max(0, min(cap, level + piece))
            print(level)


main()
