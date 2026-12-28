import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        N, C, H, W, M, kh, kw, stride, pad, q = data[at:at + 10]
        at += 10
        x = data[at:at + N * C * H * W]
        at += N * C * H * W
        size = C * kh * kw
        w = [data[at + m * size:at + (m + 1) * size] for m in range(M)]
        at += M * size
        b = data[at:at + M]
        at += M
        asked = data[at:at + q]
        at += q
        counts = [[0] * W for _ in range(H)]
        tops = list(range(-pad, H + pad - kh + 1, stride))
        lefts = list(range(-pad, W + pad - kw + 1, stride))
        patches = []
        for n in range(N):
            for top in tops:
                for left in lefts:
                    patch = []
                    for c in range(C):
                        for i in range(top, top + kh):
                            for j in range(left, left + kw):
                                if 0 <= i < H and 0 <= j < W:
                                    patch.append(x[((n * C + c) * H + i) * W + j])
                                    if n == 0 and c == 0:
                                        counts[i][j] += 1
                                else:
                                    patch.append(0)
                    patches.append(patch)
        print(size, len(patches))
        for j in asked:
            print(*patches[j])
        each = len(tops) * len(lefts)
        for n in range(N):
            for m in range(M):
                for r in range(len(tops)):
                    row = []
                    for c in range(len(lefts)):
                        patch = patches[n * each + r * len(lefts) + c]
                        row.append("%.2f" % (b[m] + sum(p * v for p, v in zip(patch, w[m]))))
                    print(" ".join(row))
        for row in counts:
            print(*row)


main()
