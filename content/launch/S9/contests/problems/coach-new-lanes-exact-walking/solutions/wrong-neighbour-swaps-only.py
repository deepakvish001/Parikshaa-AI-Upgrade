import sys


def new_lanes(n, s):
    # Return the list p[1..n] (as a 0-based list), or an empty list if impossible.
    if s % 2 or s > n * n // 2:
        return []
    p = list(range(1, n + 1))
    left = s // 2
    i = 0
    while left > 0:
        if 2 * i + 1 >= n:
            return []
        p[2 * i], p[2 * i + 1] = p[2 * i + 1], p[2 * i]
        left -= 1
        i += 1
    return p


def main():
    n, s = map(int, sys.stdin.read().split())
    p = new_lanes(n, s)
    if p:
        print(*p)
    else:
        print(-1)


main()
