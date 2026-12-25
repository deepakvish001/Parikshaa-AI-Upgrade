import sys


P = 998244353


def turning_cost(r, c, price):
    # price[i][j] is for the point after row i and column j (both from 0).
    # lines[k][mask] = ways to fill k rows so that exactly the cells of mask stick out below
    cur = {0: 1}
    lines = [cur]
    for i in range(r):
        for j in range(c):
            nxt = {}
            for mask, ways in cur.items():
                if mask >> j & 1:
                    options = (mask ^ (1 << j),)
                elif j + 1 < c and not mask >> (j + 1) & 1:
                    options = (mask | 1 << j, mask | 2 << j)
                else:
                    options = (mask | 1 << j,)
                for to in options:
                    nxt[to] = (nxt.get(to, 0) + ways) % P
            cur = nxt  # viz: cell
        lines.append(cur)
    answer = 0
    for k in range(1, r):
        # table[j][x] = layouts whose signed count at this point is x (negative x wraps around)
        table = [[0] * 16 for _ in range(c)]
        below = lines[r - k]
        for mask, ways in lines[k].items():
            if mask in below:
                ways = ways * below[mask] % P
                level = 0
                for j in range(c - 1):
                    if mask >> j & 1:
                        level += -1 if j & 1 else 1
                    table[j][level] += ways
        for j in range(c - 1):
            row = table[j][8:] + table[j][:8]
            pairs = 0
            for a in range(16):
                if row[a]:
                    for b in range(a + 1, 16):
                        pairs += row[a] * row[b] * (b - a)
            answer = (answer + 2 * pairs * price[k - 1][j]) % P
    return answer


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    r, c = data[0], data[1]
    price = [data[2 + i * (c - 1):2 + (i + 1) * (c - 1)] for i in range(r - 1)]
    print(turning_cost(r, c, price))


main()
