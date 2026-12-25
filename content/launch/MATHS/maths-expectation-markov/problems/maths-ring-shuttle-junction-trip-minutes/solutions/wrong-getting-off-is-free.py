import sys


def ride_minutes(n, junctions, a, b, h):
    # a, b, h are indexed from 1, junctions from 0. Return the value of every junction mod 998244353.
    mod = 998244353
    inverse = pow(100, -1, mod)
    k = len(junctions)
    number = {station: m for m, station in enumerate(junctions)}
    after = [0] * (k + 1)
    after[0] = 1
    rows = []
    i = junctions[0]
    for _ in range(n):
        i = i - 1 if i > 1 else n
        go = a[i] * inverse % mod
        here = [v * go % mod for v in after]  # viz: step
        here[h[i] - 1] = (here[h[i] - 1] + b[i] * inverse) % mod
        here[k] = (here[k] + (a[i] + b[i]) * inverse) % mod
        m = number.get(i)
        if m is None:
            after = here
        else:
            row = [(mod - v) % mod for v in here[:k]] + [here[k]]
            row[m] = (row[m] + 1) % mod
            rows.append((m, row))
            after = [0] * (k + 1)
            after[m] = 1
    table = [row for _, row in rows]
    for c in range(k):
        p = next(r for r in range(c, k) if table[r][c])
        table[c], table[p] = table[p], table[c]
        scale = pow(table[c][c], -1, mod)
        table[c] = [v * scale % mod for v in table[c]]
        for r in range(k):
            if r != c and table[r][c]:
                f = table[r][c]
                table[r] = [(u - f * v) % mod for u, v in zip(table[r], table[c])]
    return [table[c][k] for c in range(k)]


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    junctions = [int(v) for v in data[2:2 + k]]
    rest = [int(v) for v in data[2 + k:]]
    a = [0] + rest[0::3]
    b = [0] + rest[1::3]
    h = [0] + rest[2::3]
    print(*ride_minutes(n, junctions, a, b, h))


main()
