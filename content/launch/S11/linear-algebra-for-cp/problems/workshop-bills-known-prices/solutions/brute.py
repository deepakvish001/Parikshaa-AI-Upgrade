import sys


P = 10007


def rank(rows, width):
    rows = [r[:width] for r in rows]
    done = 0
    for c in range(width):
        pick = -1
        for i in range(done, len(rows)):
            if rows[i][c]:
                pick = i
                break
        if pick < 0:
            continue
        rows[done], rows[pick] = rows[pick], rows[done]
        inv = pow(rows[done][c], P - 2, P)
        for i in range(done + 1, len(rows)):
            f = rows[i][c] * inv % P
            rows[i] = [(a - f * b) % P for a, b in zip(rows[i], rows[done])]
        done += 1
    return done


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    accepted = []
    out = []
    at = 2
    for _ in range(m):
        bill = data[at:at + n + 1]
        at += n + 1
        rows = accepted + [bill]
        r = rank(rows, n)
        if r != rank(rows, n + 1):
            out.append(-1)
            continue
        if r > rank(accepted, n):
            accepted.append(bill)
        base = rank(accepted, n)
        known = 0
        for i in range(n):
            unit = [1 if j == i else 0 for j in range(n)] + [0]
            if rank(accepted + [unit], n) == base:
                known += 1
        out.append(known)
    print(*out)


main()
