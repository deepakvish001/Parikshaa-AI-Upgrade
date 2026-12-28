import sys
import math


def squash(u):
    if u >= 0:
        return 1.0 / (1.0 + math.exp(-u))
    e = math.exp(u)
    return e / (1.0 + e)


def decode(z, W, c):
    return [squash(sum(z[r] * W[r][j] for r in range(len(z))) + c[j]) for j in range(len(c))]


def main():
    data = iter(sys.stdin.read().split())

    def table(rows, cols):
        return [[float(next(data)) for _ in range(cols)] for _ in range(rows)]

    for _ in range(int(next(data))):
        n, k, d, m = [int(next(data)) for _ in range(4)]
        A, B, W, c = table(n, k), table(n, k), table(k, d), table(1, d)[0]
        for a, b in zip(A, B):
            la, lb = math.hypot(*a), math.hypot(*b)
            angle = None
            if la > 0 and lb > 0:
                cosine = sum(x * y for x, y in zip(a, b)) / la / lb
                if abs(cosine) <= 0.9995:
                    angle = math.acos(cosine)
            for step in range(m):
                s = step / (m - 1)
                straight = [x + s * (y - x) for x, y in zip(a, b)]
                arc = straight
                if angle is not None:
                    p = math.sin((1 - s) * angle) / math.sin(angle)
                    q = math.sin(s * angle) / math.sin(angle)
                    arc = [p * x + q * y for x, y in zip(a, b)]
                print(" ".join("%.8f" % v for v in decode(straight, W, c) + decode(arc, W, c)))


main()
