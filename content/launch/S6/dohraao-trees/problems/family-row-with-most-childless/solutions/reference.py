import sys


def busiest_row(n, parent):
    # parent[i] is the parent of person i, for i = 2..n. Return (row, count).
    row = [0] * (n + 1)
    has_child = [False] * (n + 1)
    for i in range(2, n + 1):
        row[i] = row[parent[i]] + 1
        has_child[parent[i]] = True
    count = [0] * n
    for i in range(1, n + 1):
        if not has_child[i]:
            count[row[i]] += 1  # viz: leaf
    best = 0
    for r in range(1, n):
        if count[r] >= count[best]:
            best = r
    return best, count[best]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    parent = [0, 0] + [int(x) for x in data[1:]]
    print(*busiest_row(n, parent))


main()
