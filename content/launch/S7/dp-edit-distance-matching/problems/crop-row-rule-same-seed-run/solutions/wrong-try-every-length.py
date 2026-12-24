import sys


def go(p, i, s, j):
    if i == len(p):
        return j == len(s)
    if p[i] != "*":
        return j < len(s) and p[i] in ("?", s[j]) and go(p, i + 1, s, j + 1)
    if go(p, i + 1, s, j):
        return True
    k = j
    while k < len(s) and s[k] == s[j]:
        k += 1
        if go(p, i + 1, s, k):
            return True
    return False


def main():
    sys.setrecursionlimit(100000)
    p, s = sys.stdin.read().split()
    print("YES" if go(p, 0, s, 0) else "NO")


main()
