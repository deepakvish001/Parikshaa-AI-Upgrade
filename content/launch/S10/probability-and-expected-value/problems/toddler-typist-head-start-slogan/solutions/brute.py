import sys


def main():
    data = sys.stdin.read().split()
    M = 1000000007
    k = int(data[0])
    c = [int(x) for x in data[1:k + 1]]
    w, t = data[k + 1], data[k + 2]
    m = len(w)
    total = pow(sum(c), M - 2, M)

    def step(state, ch):
        s = w[:state] + ch
        for length in range(min(m, len(s)), -1, -1):
            if s.endswith(w[:length]):
                return length

    rows = []
    for state in range(m):
        row = [0] * (m + 1)
        row[state] = 1
        row[m] = 1
        for j in range(k):
            to = step(state, chr(97 + j))
            if to < m:
                row[to] = (row[to] - c[j] * total) % M
        rows.append(row)
    for col in range(m):
        pivot = next(r for r in range(col, m) if rows[r][col])
        rows[col], rows[pivot] = rows[pivot], rows[col]
        inv = pow(rows[col][col], M - 2, M)
        rows[col] = [x * inv % M for x in rows[col]]
        for r in range(m):
            if r != col and rows[r][col]:
                f = rows[r][col]
                rows[r] = [(x - f * y) % M for x, y in zip(rows[r], rows[col])]
    value = [rows[s][m] for s in range(m)] + [0]
    out, state = [value[0]], 0
    for ch in t:
        if state < m:
            state = step(state, ch)
        out.append(value[state])
    print(*out)


main()
