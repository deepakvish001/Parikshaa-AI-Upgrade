import sys


def fits(p, i, s, j):
    if i == len(p):
        return j == len(s)
    if p[i] == "*":
        return fits(p, i + 1, s, j) or (j < len(s) and fits(p, i, s, j + 1))
    return j < len(s) and p[i] in ("?", s[j]) and fits(p, i + 1, s, j + 1)


def main():
    sys.setrecursionlimit(100000)
    data = sys.stdin.read().split()
    print(sum(fits(data[0], 0, w, 0) for w in data[2:]))


main()
