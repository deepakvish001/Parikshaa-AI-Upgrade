import sys


def main():
    n, total = map(int, sys.stdin.read().split())
    if total < n or total > n * (n + 1) // 2:
        print(-1)
        return
    z = 0
    while z + 1 < n and (n - z - 1) * (n - z - 2) // 2 + n >= total:
        z += 1
    print(*(list(range(n, n - z, -1)) + list(range(1, n - z + 1))))


main()
