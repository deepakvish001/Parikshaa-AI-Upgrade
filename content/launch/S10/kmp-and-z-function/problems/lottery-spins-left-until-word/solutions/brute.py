import sys


def main():
    data = sys.stdin.read().split()
    k, w, h = int(data[0]), data[1], data[2]
    if h == "-":
        h = ""
    mod = 1000000007
    m = len(w)

    def step(state, ch):
        text = w[:state] + ch
        length = min(len(text), m)
        while not text.endswith(w[:length]):
            length -= 1
        return length

    state = 0
    for ch in h:
        state = step(state, ch)
        if state == m:
            print(0)
            return
    part = pow(k, mod - 2, mod)
    rows = []
    for s in range(m):
        row = [0] * (m + 1)
        row[s] = 1
        row[m] = 1
        for c in range(k):
            t = step(s, chr(97 + c))
            if t < m:
                row[t] = (row[t] - part) % mod
        rows.append(row)
    for col in range(m):
        pivot = next(r for r in range(col, m) if rows[r][col])
        rows[col], rows[pivot] = rows[pivot], rows[col]
        inv = pow(rows[col][col], mod - 2, mod)
        rows[col] = [x * inv % mod for x in rows[col]]
        for r in range(m):
            f = rows[r][col]
            if r != col and f:
                rows[r] = [(x - f * y) % mod for x, y in zip(rows[r], rows[col])]
    print(rows[state][m])


main()
