import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, C, H, W, d, P = (int(x) for x in data[at:at + 6])
        at += 6
        days = [int(x) for x in data[at:at + N]]
        at += N
        weights = []
        for _ in range(d):
            weights.append([float(x) for x in data[at:at + 2 * C]])
            at += 2 * C
        half = d // 2
        codes = []
        for day in days:
            code = [0.0] * d
            for k in range(half):
                angle = day / P ** (k / half)
                code[k] = math.sin(angle)
                code[half + k] = math.cos(angle)
            codes.append(code)
            print(" ".join("%.6f" % v for v in code))
        for code in codes:
            row = []
            for c in range(C):
                scale = sum(code[j] * weights[j][c] for j in range(d))
                shift = sum(code[j] * weights[j][C + c] for j in range(d))
                for _ in range(H * W):
                    row.append(float(data[at]) * (1 + scale) + shift)
                    at += 1
            print(" ".join("%.6f" % v for v in row))


main()
