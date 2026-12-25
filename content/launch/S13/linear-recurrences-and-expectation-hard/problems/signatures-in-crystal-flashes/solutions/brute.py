import sys


MOD = 998244353


def main():
    data = sys.stdin.read().split()
    c, k, r = map(int, data[:3])
    words = data[3 : 3 + k]
    starts = {w[:i] for w in words for i in range(len(w) + 1)}

    def step(state, letter):
        row, seen = state
        row += letter
        while row not in starts:
            row = row[1:]
        for i, w in enumerate(words):
            if row.endswith(w):
                seen |= 1 << i
        return row, seen

    number = {("", 0): 0}
    order = [("", 0)]
    rows = []
    for state in order:
        goes = []
        for x in range(c):
            t = step(state, chr(97 + x))
            if bin(t[1]).count("1") >= r:
                continue
            if t not in number:
                number[t] = len(order)
                order.append(t)
            goes.append(number[t])
        rows.append(goes)
    size = len(order)
    table = []
    for i, goes in enumerate(rows):
        row = [0] * (size + 1)
        row[i] = c
        row[size] = c
        for t in goes:
            row[t] -= 1
        table.append([x % MOD for x in row])
    for col in range(size):
        at = col
        while table[at][col] == 0:
            at += 1
        table[col], table[at] = table[at], table[col]
        inv = pow(table[col][col], MOD - 2, MOD)
        table[col] = [x * inv % MOD for x in table[col]]
        for i in range(size):
            if i != col and table[i][col]:
                f = table[i][col]
                table[i] = [(x - f * y) % MOD for x, y in zip(table[i], table[col])]
    print(table[0][size])


main()
