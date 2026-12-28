import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, k, m, za, zb, zo, mult, shift = data[at:at + 8]
        at += 8
        A = [data[at + i * k:at + i * k + k] for i in range(n)]
        at += n * k
        B = [data[at + p * m:at + p * m + m] for p in range(k)]
        at += k * m
        bias = data[at:at + m]
        at += m
        row = [sum(-zb * v for v in A[i]) for i in range(n)]
        col = []
        for j in range(m):
            rest = bias[j]
            for p in range(k):
                rest += za * zb - za * B[p][j]
            col.append(rest)
        Q = []
        for i in range(n):
            out = []
            for j in range(m):
                acc = bias[j]
                for p in range(k):
                    acc += (A[i][p] - za) * (B[p][j] - zb)
                v = zo + (2 * acc * mult + 2 ** shift) // 2 ** (shift + 1)
                out.append(max(-128, min(127, v)))
            Q.append(out)
        print(*row)
        print(*col)
        if n * m <= 400:
            for out in Q:
                print(*out)
        else:
            print(*[sum(out) for out in Q])
            print(*[sum(out[j] for out in Q) for j in range(m)])


main()
