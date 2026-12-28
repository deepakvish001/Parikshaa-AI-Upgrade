import sys
from fractions import Fraction


def det(rows):
    rows = [[Fraction(v) for v in r] for r in rows]
    n, result = len(rows), Fraction(1)
    for c in range(n):
        p = next((i for i in range(c, n) if rows[i][c] != 0), None)
        if p is None:
            return Fraction(0)
        if p != c:
            rows[c], rows[p] = rows[p], rows[c]
            result = -result
        result *= rows[c][c]
        for i in range(c + 1, n):
            f = rows[i][c] / rows[c][c]
            rows[i] = [v - f * w for v, w in zip(rows[i], rows[c])]
    return result


def never_negative(S):
    n = len(S)
    for group in range(1, 2 ** n):
        keep = [i for i in range(n) if group >> i & 1]
        if det([[S[i][j] for j in keep] for i in keep]) < 0:
            return False
    return True


def shape_of(M):
    n = len(M)
    S = [[M[i][j] + M[j][i] for j in range(n)] for i in range(n)]
    N = [[-v for v in r] for r in S]
    up, down = never_negative(S), never_negative(N)
    if up and down:
        return "flat"
    if up:
        return "bowl" if det(S) != 0 else "valley"
    if down:
        return "peak" if det(S) != 0 else "ridge"
    return "saddle"


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n = data[at]
        at += 1
        print(shape_of([data[at + i * n:at + i * n + n] for i in range(n)]))
        at += n * n


main()
