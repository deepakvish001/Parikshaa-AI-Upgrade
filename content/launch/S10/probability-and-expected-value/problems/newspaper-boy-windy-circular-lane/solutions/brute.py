import sys


def main():
    data = sys.stdin.read().split()
    length, start, p, m = [int(x) for x in data[:4]]
    houses = [int(x) for x in data[4:4 + m]]
    mod = 998244353
    ahead = p * pow(100, mod - 2, mod) % mod
    bit = [0] * length
    for i, x in enumerate(houses):
        bit[x] = 1 << i
    full = (1 << m) - 1
    value = {full: [0] * length}
    for seen in range(full - 1, -1, -1):
        rows = []
        for x in range(length):
            row = [0] * (length + 1)
            row[x] = 1
            here = seen | bit[x]
            if here != seen:
                row[length] = value[here][x]
            else:
                row[length] = 1
                for y, chance in (((x - 1) % length, 1 - ahead), ((x + 1) % length, ahead)):
                    nxt = seen | bit[y]
                    if nxt == seen:
                        row[y] = (row[y] - chance) % mod
                    else:
                        row[length] = (row[length] + chance * value[nxt][y]) % mod
            rows.append(row)
        for col in range(length):
            pivot = next(r for r in range(col, length) if rows[r][col])
            rows[col], rows[pivot] = rows[pivot], rows[col]
            inv = pow(rows[col][col], mod - 2, mod)
            rows[col] = [v * inv % mod for v in rows[col]]
            for r in range(length):
                if r != col and rows[r][col]:
                    f = rows[r][col]
                    rows[r] = [(v - f * w) % mod for v, w in zip(rows[r], rows[col])]
        value[seen] = [rows[x][length] for x in range(length)]
    print(value[0][start])


main()
