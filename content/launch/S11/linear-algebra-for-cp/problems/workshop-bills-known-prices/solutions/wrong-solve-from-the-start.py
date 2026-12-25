import sys


def known_prices(n, bills):
    P = 10007
    out = []
    accepted = []
    for bill in bills:
        rows = {}
        for old in accepted:
            r = list(old)
            for c, other in rows.items():
                f = r[c]
                if f:
                    r = [(a - f * b) % P for a, b in zip(r, other)]
            p = next((c for c in range(n) if r[c]), -1)
            if p < 0:
                continue
            inv = pow(r[p], P - 2, P)
            r = [a * inv % P for a in r]
            for c, other in rows.items():
                f = other[p]
                if f:
                    rows[c] = [(a - f * b) % P for a, b in zip(other, r)]
            rows[p] = r
        accepted.append(bill)
        row = list(bill)
        for c, other in rows.items():
            f = row[c]
            if f:
                row = [(a - f * b) % P for a, b in zip(row, other)]
        pivot = next((c for c in range(n) if row[c]), -1)
        if pivot < 0:
            if row[n]:
                accepted.pop()
                out.append(-1)
                continue
        else:
            inv = pow(row[pivot], P - 2, P)
            row = [a * inv % P for a in row]
            for c, other in rows.items():
                f = other[pivot]
                if f:
                    rows[c] = [(a - f * b) % P for a, b in zip(other, row)]  # viz: clean
            rows[pivot] = row
        known = sum(1 for r in rows.values() if r[:n].count(0) == n - 1)
        out.append(known)  # viz: report
    return out


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    bills = [data[2 + k * (n + 1):2 + (k + 1) * (n + 1)] for k in range(m)]
    print(*known_prices(n, bills))


main()
