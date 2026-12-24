import sys


def go(i, j, joined):
    if i == len(a) or j == len(b):
        return 0
    result = max(go(i + 1, j, False), go(i, j + 1, False))
    if a[i] == b[j]:
        result = max(result, 1 + (k if joined else 0) + go(i + 1, j + 1, True))
    return result


a, b, k = sys.stdin.read().split()
k = int(k)
sys.setrecursionlimit(5000)
print(go(0, 0, False))
