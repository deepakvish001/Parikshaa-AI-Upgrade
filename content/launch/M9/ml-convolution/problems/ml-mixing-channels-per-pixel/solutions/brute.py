import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, C, H, W, O = map(int, data[at:at + 5])
        at += 5
        X = [int(v) for v in data[at:at + N * C * H * W]]
        at += N * C * H * W
        K = []
        for _ in range(O):
            K.append([round(10 * float(v)) for v in data[at:at + C]])
            at += C
        bias = [round(10 * float(v)) for v in data[at:at + O]]
        at += O
        print(N, O, H, W)
        for n in range(N):
            for o in range(O):
                for r in range(H):
                    row = []
                    for c in range(W):
                        tenths = bias[o]
                        for m in range(C):
                            tenths += K[o][m] * X[n * C * H * W + m * H * W + r * W + c]
                        row.append("%.4f" % (tenths / 10))
                    print(" ".join(row))


main()
