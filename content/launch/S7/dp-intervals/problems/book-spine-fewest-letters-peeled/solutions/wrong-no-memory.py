import sys


sys.setrecursionlimit(10000)


def cost(s, a, b):
    if a >= b:
        return 0
    if s[a] == s[b]:
        return cost(s, a + 1, b - 1)
    return 1 + min(cost(s, a + 1, b), cost(s, a, b - 1))


def main():
    s = sys.stdin.read().strip()
    print(cost(s, 0, len(s) - 1))


main()
