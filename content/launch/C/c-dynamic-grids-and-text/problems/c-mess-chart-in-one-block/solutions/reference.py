import sys


def main():
    it = iter(map(int, sys.stdin.read().split()))
    r, c, q = next(it), next(it), next(it)
    table = [[next(it) for _ in range(c)] for _ in range(r)]
    for _ in range(q):
        kind = next(it)
        if kind == 1:
            d, p, v = next(it), next(it), next(it)
            table[d][p] += v
        elif kind == 2:
            print(sum(table[next(it)]))
        elif kind == 3:
            p = next(it)
            print(sum(row[p] for row in table))
        else:
            k = next(it)
            print(table[k // c][k % c])
    print(" ".join(str(x) for row in table for x in row))


main()
