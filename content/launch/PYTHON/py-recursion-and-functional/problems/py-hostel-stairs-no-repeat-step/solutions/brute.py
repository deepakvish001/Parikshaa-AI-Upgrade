import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    k, q = d[0], d[1]
    sizes = d[2:2 + k]
    asked = d[2 + k:2 + k + q]
    table = [{last: 1 for last in sizes + [0]}]
    for h in range(1, 301):
        row = {}
        for last in sizes + [0]:
            row[last] = sum(table[h - s][s] for s in sizes if s != last and s <= h) % 1000003
        table.append(row)
    for n in asked:
        print(table[n][0])


main()
