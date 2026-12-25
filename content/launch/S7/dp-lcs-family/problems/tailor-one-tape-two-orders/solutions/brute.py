import sys


sys.setrecursionlimit(10000)


def go(a, b, i, j):
    if i == len(a):
        return b[j:]
    if j == len(b):
        return a[i:]
    if a[i] == b[j]:
        return a[i] + go(a, b, i + 1, j + 1)
    one = a[i] + go(a, b, i + 1, j)
    two = b[j] + go(a, b, i, j + 1)
    return min(one, two, key=lambda t: (len(t), t))


def main():
    a, b = sys.stdin.read().split()
    print(go(a, b, 0, 0))


main()
