import sys


def main():
    n, k, a, b = map(int, sys.stdin.read().split())
    seen = [1] * (k + 1)
    tries = 0
    while seen[k] < n + 1:
        tries += 1
        for c in range(k, 0, -1):
            seen[c] = min(n + 1, seen[c] + seen[c - 1])
    print(tries * max(a, b))


main()
