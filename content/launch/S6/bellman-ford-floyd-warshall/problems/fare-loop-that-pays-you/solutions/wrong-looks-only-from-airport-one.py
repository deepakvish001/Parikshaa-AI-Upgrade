import sys


def has_paying_loop(n, flights):
    # flights is a list of (u, v, w). Return True if some round trip totals below zero.
    low = [0, 0] + [10 ** 15] * (n - 1)
    for _ in range(n):
        changed = False
        for u, v, w in flights:
            if low[u] < 10 ** 14 and low[u] + w < low[v]:
                low[v] = low[u] + w  # viz: lower
                changed = True
        if not changed:
            return False
    return True


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    flights = [tuple(data[2 + 3 * i:5 + 3 * i]) for i in range(m)]
    print("YES" if has_paying_loop(n, flights) else "NO")


main()
