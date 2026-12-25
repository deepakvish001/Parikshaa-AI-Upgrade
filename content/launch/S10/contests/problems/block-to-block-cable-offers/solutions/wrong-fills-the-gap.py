import sys


def cheapest_network(n, offers):
    # offers is a list of (a, b, c, d, w). Return the smallest total cost, or -1.
    group = list(range(n + 1))
    skip = list(range(n + 1))

    def root(up, x):
        while up[x] != x:
            up[x] = up[up[x]]
            x = up[x]
        return x

    total, parts = 0, n
    for a, b, c, d, w in sorted(offers, key=lambda offer: offer[4]):
        for left, right in ((min(a, c), max(b, d)),):
            i = root(skip, left)
            while i < right:
                x, y = root(group, i), root(group, i + 1)
                if x != y:
                    group[x] = y
                    total += w  # viz: join
                    parts -= 1
                skip[i] = i + 1
                i = root(skip, i + 1)
        x, y = root(group, a), root(group, c)
        if x != y:
            group[x] = y
            total += w
            parts -= 1
    return total if parts == 1 else -1


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    offers = [tuple(map(int, data[2 + 5 * i : 7 + 5 * i])) for i in range(q)]
    print(cheapest_network(n, offers))


main()
