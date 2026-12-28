import sys
import math


def box(q, k, c, e, g):
    r = abs(k - q)
    if r < e:
        b = r
    else:
        b, top = e, e * g
        while r >= top and b < c - 1:
            b += 1
            top *= g
    return b if k <= q else c + b


def main():
    data = sys.stdin.read().split()
    at = 1

    def row(n, kind):
        nonlocal at
        at += n
        return [kind(x) for x in data[at - n:at]]

    for _ in range(int(data[0])):
        H, n, m, c, e, g = row(6, int)
        qpos, kpos = row(n, int), row(m, int)
        B = [row(2 * c, float) for _ in range(H)]
        R = [[box(q, k, c, e, g) for k in kpos] for q in qpos]
        for r in R:
            print(" ".join(map(str, r)))
        for h in range(H):
            for i in range(n):
                s = [x + B[h][b] for x, b in zip(row(m, float), R[i])]
                top = max(s)
                p = [math.exp(x - top) for x in s]
                total = sum(p)
                print(" ".join("%.6f" % (x / total) for x in p))


main()
