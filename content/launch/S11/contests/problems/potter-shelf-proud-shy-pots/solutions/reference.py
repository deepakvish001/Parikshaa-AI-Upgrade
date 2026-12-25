import sys


def shelf_rows(n, mood):
    # mood[i] is the mood of pot i + 1. Return the number of happy rows modulo 1000000007.
    mod = 1000000007
    if n == 1:
        return 1
    first = mood[0]
    # ways[w][k]: k blocks, w sealed ends
    ways = [[0] * (n + 3) for _ in range(3)]
    if first != "P":
        ways[0][1] = 1
        ways[1][1] = 2
    for i in range(1, n):
        kind = mood[i]
        new = [[0] * (n + 3) for _ in range(3)]
        top = min(i, n - i) + 2
        for w in range(3):
            a = ways[w]
            row = new[w]
            if kind == "A":
                row[1:top + 1] = [((k - w) * a[k - 1] + (2 * k - w) * a[k] + k * a[k + 1]) % mod for k in range(1, top + 1)]
            elif kind == "S":
                row[1:top + 1] = [(k - w) * a[k - 1] % mod for k in range(1, top + 1)]
            else:
                row[1:top + 1] = [k * a[k + 1] % mod for k in range(1, top + 1)]
            if w:
                # pots that seal one of the 3 - w open ends
                b = ways[w - 1]
                left = b[0:top] if kind != "P" else [0] * top
                same = b[1:top + 1] if kind != "S" else [0] * top
                t = 3 - w
                row[1:top + 1] = [(r + t * (x + y)) % mod for r, x, y in zip(row[1:top + 1], left, same)]
        ways = new  # viz: pot
    return ways[2][1]


def main():
    d = sys.stdin.read().split()
    print(shelf_rows(int(d[0]), d[1]))


main()
