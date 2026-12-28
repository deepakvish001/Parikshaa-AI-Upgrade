import sys
import numpy as np


def cheaper_product(A, B, C):
    p, q = A.shape
    r, s = C.shape
    ab_first = p * q * r + p * r * s
    bc_first = q * r * s + p * q * s
    if ab_first <= bc_first:
        return ab_first, bc_first, "AB", (A @ B) @ C
    return ab_first, bc_first, "BC", A @ (B @ C)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        p, q, r, s = map(int, data[at:at + 4])
        at += 4
        tables = []
        for h, w in ((p, q), (q, r), (r, s)):
            tables.append(np.array(data[at:at + h * w], dtype=np.int64).reshape(h, w))
            at += h * w
        ab_first, bc_first, way, product = cheaper_product(*tables)
        print(ab_first, bc_first, way)
        print("\n".join(" ".join(map(str, row)) for row in product.tolist()))


main()
