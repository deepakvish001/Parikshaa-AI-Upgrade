import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        C, H, W, M, kh, kw, pad, q = data[at:at + 8]
        at += 8
        x = data[at:at + C * H * W]
        at += C * H * W
        w = data[at:at + M * C * kh * kw]
        at += M * C * kh * kw
        print(M, H + 2 * pad - kh + 1, W + 2 * pad - kw + 1)
        for _ in range(q):
            m, r, s = data[at:at + 3]
            at += 3
            total = 0
            for c in range(C):
                for i in range(kh):
                    y = r + i - pad
                    if not 0 <= y < H:
                        continue
                    for j in range(kw):
                        z = s + j - pad
                        if 0 <= z < W:
                            total += w[((m * C + c) * kh + i) * kw + j] * x[(c * H + y) * W + z]
            print("%.6f" % total)


main()
