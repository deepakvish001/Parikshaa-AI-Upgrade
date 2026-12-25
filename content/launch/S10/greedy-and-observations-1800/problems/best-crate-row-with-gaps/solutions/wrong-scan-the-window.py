import sys


def best_row(k, g, a):
    # Return the list of chosen grades, or an empty list if it is impossible.
    n = len(a)
    if (k - 1) * g + 1 > n:
        return []
    line = []
    head = 0
    pushed = 0
    low = 0
    row = []
    for t in range(k):
        high = n - 1 - (k - 1 - t) * g
        at = low
        for i in range(low, high + 1):
            if a[i] > a[at]:
                at = i
        row.append(a[at])  # viz: pick
        low = at + g
    return row


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k, g = d[:3]
    row = best_row(k, g, d[3:])
    if row:
        print(*row)
    else:
        print(-1)


main()
