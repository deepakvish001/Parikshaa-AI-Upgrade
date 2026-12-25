import sys


def go(s, t, i, j):
    if j == len(t):
        return 1
    if i == len(s):
        return 0
    total = go(s, t, i + 1, j)
    if s[i] == t[j]:
        total += go(s, t, i + 1, j + 1)
    return total


def main():
    sys.setrecursionlimit(100000)
    s, t = sys.stdin.read().split()
    print(go(s, t, 0, 0) % 1000000007)


main()
