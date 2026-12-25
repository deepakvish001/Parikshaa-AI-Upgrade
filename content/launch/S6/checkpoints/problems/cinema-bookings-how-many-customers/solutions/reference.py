import sys


def count_customers(n, bookings):
    # bookings is a list of (phone, card). Return (customers, most_bookings).
    shift = 200000
    parent = list(range(2 * shift + 1))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for p, c in bookings:
        a, b = find(p), find(shift + c)
        if a != b:
            parent[a] = b
    total = {}
    for p, c in bookings:
        root = find(p)
        total[root] = total.get(root, 0) + 1  # viz: count
    return len(total), max(total.values())


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    bookings = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(n)]
    print(*count_customers(n, bookings))


main()
