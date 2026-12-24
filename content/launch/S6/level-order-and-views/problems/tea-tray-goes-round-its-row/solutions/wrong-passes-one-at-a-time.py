import sys


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    a = [int(v) for v in data[1:m + 1]]
    rest = [int(v) for v in data[m + 1:]]
    val, left, right = [a[0]], [-1], [-1]
    at, i = 1, 0
    while i < len(val):
        for side in (left, right):
            if at < m and a[at] != -1:
                side[i] = len(val)
                val.append(a[at])
                left.append(-1)
                right.append(-1)
            at += 1
        i += 1
    n = len(val)

    rows, row = [], [0]
    place = {}
    while row:
        for i, u in enumerate(row):
            place[val[u]] = (len(rows), i)
        rows.append([val[u] for u in row])
        row = [c for u in row for c in (left[u], right[u]) if c != -1]
    out = []
    for t in range(rest[0]):
        x, k = rest[1 + 2 * t], rest[2 + 2 * t]
        r, i = place[x]
        for _ in range(k):
            i += 1
            if i == len(rows[r]):
                i = 0
        out.append(rows[r][i])
    print(*out)


main()
