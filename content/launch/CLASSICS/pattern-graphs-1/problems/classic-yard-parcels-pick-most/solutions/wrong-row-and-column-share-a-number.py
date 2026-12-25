import sys


def most_removable(r, c):
    # parcel i lies on row r[i], column c[i]. Return how many parcels can be picked up.
    rows, cols, parent = {}, {}, []

    def node(table, key):
        if key not in table:
            table[key] = len(parent)
            parent.append(len(parent))
        return table[key]

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    joins = 0
    for x, y in zip(r, c):
        a, b = find(node(rows, x)), find(node(rows, y))
        if a != b:
            parent[a] = b  # viz: join
            joins += 1
    groups = len(parent) - joins
    return len(r) - groups


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    r = [int(data[1 + 2 * i]) for i in range(n)]
    c = [int(data[2 + 2 * i]) for i in range(n)]
    print(most_removable(r, c))


main()
