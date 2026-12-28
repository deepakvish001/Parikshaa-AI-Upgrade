import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, C, H, W, O, kh, kw, s, p = map(int, data[at:at + 9])
        at += 9
        X = [int(v) for v in data[at:at + N * C * H * W]]
        at += N * C * H * W
        K = [round(10 * float(v)) for v in data[at:at + O * C * kh * kw]]
        at += O * C * kh * kw
        bias = [round(10 * float(v)) for v in data[at:at + O]]
        at += O
        tops = range(-p, H + p - kh + 1, s)
        lefts = range(-p, W + p - kw + 1, s)
        print(N, O, len(tops), len(lefts))
        for n in range(N):
            for o in range(O):
                for top in tops:
                    row = []
                    for left in lefts:
                        tenths = bias[o]
                        for m in range(C):
                            for i in range(kh):
                                y = top + i
                                if not 0 <= y < H:
                                    continue
                                for j in range(kw):
                                    x = left + j
                                    if 0 <= x < W:
                                        tenths += K[((o * C + m) * kh + i) * kw + j] * X[((n * C + m) * H + y) * W + x]
                        row.append("%.4f" % (tenths / 10))
                    print(" ".join(row))


main()
