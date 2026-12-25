import sys


def go(p, i, s, j):
    if i == len(p):
        return 1 if j == len(s) else 0
    if p[i] == "*":
        return sum(go(p, i + 1, s, k) for k in range(j, len(s) + 1))
    if j < len(s) and p[i] in ("?", s[j]):
        return go(p, i + 1, s, j + 1)
    return 0


def main():
    sys.setrecursionlimit(100000)
    p, s = sys.stdin.read().split()
    print(go(p, 0, s, 0) % 1000000007)


main()
