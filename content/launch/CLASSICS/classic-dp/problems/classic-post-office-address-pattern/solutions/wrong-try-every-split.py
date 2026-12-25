import sys


def fits(t, p, i, j):
    if j == len(p):
        return i == len(t)
    same = i < len(t) and p[j] in (t[i], ".")
    if j + 1 < len(p) and p[j + 1] == "*":
        return fits(t, p, i, j + 2) or (same and fits(t, p, i + 1, j))
    return same and fits(t, p, i + 1, j + 1)


def main():
    sys.setrecursionlimit(20000)
    t, p = sys.stdin.read().split()
    print("YES" if fits(t, p, 0, 0) else "NO")


main()
