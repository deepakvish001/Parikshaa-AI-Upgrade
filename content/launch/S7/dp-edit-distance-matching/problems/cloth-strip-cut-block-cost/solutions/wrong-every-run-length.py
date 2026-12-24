import sys


def go(i, j):
    a, b, c, o, e = DATA
    if i == len(a) and j == len(b):
        return 0
    best = 10**18
    if i < len(a) and j < len(b):
        best = (0 if a[i] == b[j] else c) + go(i + 1, j + 1)
    for k in range(i + 1, len(a) + 1):
        best = min(best, o + (k - i) * e + go(k, j))
    for k in range(j + 1, len(b) + 1):
        best = min(best, o + (k - j) * e + go(i, k))
    return best


def main():
    global DATA
    a, b, c, o, e = sys.stdin.read().split()
    DATA = (a, b, int(c), int(o), int(e))
    sys.setrecursionlimit(100000)
    print(go(0, 0))


main()
