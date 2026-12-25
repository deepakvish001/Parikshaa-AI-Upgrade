import sys


sys.setrecursionlimit(10000)


def go(a, b, k, i, j):
    if i >= len(a) or j >= len(b):
        return 0
    best = max(go(a, b, k, i + 1, j), go(a, b, k, i, j + 1))
    size = 0
    while i + size < len(a) and j + size < len(b) and a[i + size] == b[j + size]:
        size += 1
        if size >= k:
            best = max(best, size + go(a, b, k, i + size, j + size))
    return best


def main():
    data = sys.stdin.read().split()
    print(go(data[1], data[2], int(data[0]), 0, 0))


main()
