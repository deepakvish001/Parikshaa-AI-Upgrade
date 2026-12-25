import sys


def multiply(r, m, c, a, b):
    # a, b: lists of (row, column, value). Return the non-zero cells of C, sorted.
    b_rows = {}
    for k, j, w in b:
        b_rows.setdefault(k, []).append((j, w))
    a_rows = {}
    for i, k, v in a:
        a_rows.setdefault(i, []).append((k, v))
    result = []
    for i in sorted(a_rows):
        acc = {}
        for k, v in a_rows[i]:
            for k2, j, w in b:
                if k == k2:
                    acc[j] = acc.get(j, 0) + v * w
        for j in sorted(acc):
            if acc[j] != 0:
                result.append((i, j, acc[j]))
    return result


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, m, c, p, q = data[:5]
    cells = [tuple(data[x:x + 3]) for x in range(5, 5 + 3 * (p + q), 3)]
    result = multiply(r, m, c, cells[:p], cells[p:])
    print(len(result))
    for i, j, v in result:
        print(i, j, v)


main()
