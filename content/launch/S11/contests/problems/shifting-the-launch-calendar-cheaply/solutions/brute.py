import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    rows = [data[1 + 5 * i:6 + 5 * i] for i in range(n)]
    spread = sum(row[4] for row in rows) + 1
    low = min(row[0] for row in rows) - spread
    high = max(row[0] for row in rows) + spread
    big = 10**18
    cost = []
    for i, (a, p, q, l, r) in enumerate(rows):
        now = []
        for x in range(low, high + 1):
            here = p * (x - a) if x > a else q * (a - x)
            if i:
                before = big
                for y in range(x - r, x - l + 1):
                    if low <= y <= high:
                        before = min(before, cost[y - low])
                here += before
            now.append(here)
        cost = now
    print(min(cost))


main()
