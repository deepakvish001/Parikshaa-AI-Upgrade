import sys
from itertools import permutations


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, q = data[0], data[1]
    a = [data[2 + i * n:2 + (i + 1) * n] for i in range(n)]
    at = 2 + n * n
    out = []
    signed = []
    for p in permutations(range(n)):
        inversions = sum(1 for i in range(n) for k in range(i + 1, n) if p[i] > p[k])
        signed.append((-1 if inversions % 2 else 1, p))
    for _ in range(q):
        i, j, v = data[at:at + 3]
        at += 3
        b = [row[:] for row in a]
        b[i - 1][j - 1] = v
        total = 0
        for sign, p in signed:
            term = sign
            for r in range(n):
                term = term * b[r][p[r]]
            total += term
        out.append(total % 998244353)
    print(*out)


main()
