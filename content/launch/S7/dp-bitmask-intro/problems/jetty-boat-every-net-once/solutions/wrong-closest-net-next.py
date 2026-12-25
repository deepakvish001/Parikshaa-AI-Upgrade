import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    t = [d[1 + i * (n + 1):1 + (i + 1) * (n + 1)] for i in range(n + 1)]
    left = set(range(1, n + 1))
    at, total = 0, 0
    while left:
        x = min(left, key=lambda j: (t[at][j], j))
        total += t[at][x]
        left.remove(x)
        at = x
    print(total)


main()
