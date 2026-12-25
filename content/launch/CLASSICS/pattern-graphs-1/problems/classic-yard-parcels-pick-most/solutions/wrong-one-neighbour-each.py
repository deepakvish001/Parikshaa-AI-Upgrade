import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    parent = list(range(n))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    first_row, first_col = {}, {}
    for i in range(n):
        r, c = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        if r in first_row:
            parent[find(i)] = find(first_row[r])
        elif c in first_col:
            parent[find(i)] = find(first_col[c])
        first_row.setdefault(r, i)
        first_col.setdefault(c, i)
    print(n - len({find(i) for i in range(n)}))


main()
