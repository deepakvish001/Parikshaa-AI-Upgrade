import sys


def new_lanes(n, s):
    # Return the list p[1..n] (as a 0-based list), or an empty list if impossible.
    if s % 2 or s > n * n // 2:
        return []
    p = list(range(1, n + 1))
    left = s // 2
    i = 0
    while left > 0:
        step = min(left, n - 1 - 2 * i)
        p[i], p[i + step] = p[i + step], p[i]  # viz: swap
        left -= step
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
