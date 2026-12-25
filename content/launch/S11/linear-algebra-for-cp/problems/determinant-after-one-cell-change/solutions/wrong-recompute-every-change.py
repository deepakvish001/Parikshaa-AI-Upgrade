import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, q = data[0], data[1]
    a = [data[2 + i * n:2 + (i + 1) * n] for i in range(n)]
    at = 2 + n * n
    P = 998244353
    out = []
    for _ in range(q):
        i, j, v = data[at:at + 3]
        at += 3
        b = [row[:] for row in a]
        b[i - 1][j - 1] = v
        det = 1
        for c in range(n):
            pick = next((k for k in range(c, n) if b[k][c]), -1)
            if pick < 0:
                det = 0
                break
            if pick != c:
                b[c], b[pick] = b[pick], b[c]
                det = -det
            det = det * b[c][c] % P
            inv = pow(b[c][c], P - 2, P)
            for k in range(c + 1, n):
                f = b[k][c] * inv % P
                if f:
                    b[k] = [(x - f * y) % P for x, y in zip(b[k], b[c])]
        out.append(det % P)
    print(*out)


main()
