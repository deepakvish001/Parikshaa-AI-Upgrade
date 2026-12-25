import sys


def go(a, b, c, i, j):
    if i == len(a):
        return sum(x != y for x, y in zip(b[j:], c[i + j:]))
    if j == len(b):
        return sum(x != y for x, y in zip(a[i:], c[i + j:]))
    return min(go(a, b, c, i + 1, j) + (a[i] != c[i + j]), go(a, b, c, i, j + 1) + (b[j] != c[i + j]))


def main():
    sys.setrecursionlimit(100000)
    a, b, c = sys.stdin.read().split()
    print(go(a, b, c, 0, 0))


main()
