import sys


def cheapest_with_pass(toll):
    m = len(toll[0])
    inf = 10**12
    keep = [inf] * m
    used = [inf] * m
    for r, row in enumerate(toll):
        for c in range(m):
            a = keep[c]
            b = used[c]
            if c > 0:
                a = min(a, keep[c - 1])
                b = min(b, used[c - 1])
            if r == 0 and c == 0:
                a = 0
            keep[c] = a + row[c]
            used[c] = min(b + row[c], a)  # viz: town
    return used[m - 1]


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    toll = [[int(x) for x in data[2 + i * m:2 + (i + 1) * m]] for i in range(n)]
    print(cheapest_with_pass(toll))


main()
