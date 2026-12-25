import sys


def main():
    n, c1, c2, c3 = map(int, sys.stdin.read().split())
    mod = 1000000007
    colours = [c1, c2, c3]
    rows = [[0, 0, 0]]
    for total in range(1, n + 1):
        row = []
        for last in range(3):
            length = last + 1
            ways = 0
            if total == length:
                ways = 1
            elif total > length:
                ways = sum(rows[total - length][other] for other in range(3) if other != last)
            row.append(ways * colours[last] % mod)
        rows.append(row)
    print(sum(rows[n]) % mod)


main()
