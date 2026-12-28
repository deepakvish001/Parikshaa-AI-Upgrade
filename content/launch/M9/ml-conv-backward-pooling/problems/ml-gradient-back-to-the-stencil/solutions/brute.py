import sys


def show(values, width):
    for at in range(0, len(values), width):
        print(" ".join("%.3f" % v for v in values[at:at + width]))


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        N, C, H, W, O, kh, kw, s, p = data[at:at + 9]
        at += 9
        ho, wo = (H + 2 * p - kh) // s + 1, (W + 2 * p - kw) // s + 1
        x = data[at:at + N * C * H * W]
        at += len(x)
        w = data[at:at + O * C * kh * kw]
        at += len(w)
        g = data[at:at + N * O * ho * wo]
        at += len(g)
        dw, db, dx = [0] * len(w), [0] * O, [0] * len(x)
        place = 0
        for n in range(N):
            for o in range(O):
                for i in range(ho):
                    for j in range(wo):
                        blame = g[place]
                        place += 1
                        db[o] += blame
                        for c in range(C):
                            for a in range(kh):
                                r = i * s + a - p
                                if not 0 <= r < H:
                                    continue
                                for b in range(kw):
                                    q = j * s + b - p
                                    if 0 <= q < W:
                                        weight = ((o * C + c) * kh + a) * kw + b
                                        pixel = ((n * C + c) * H + r) * W + q
                                        dw[weight] += blame * x[pixel]
                                        dx[pixel] += blame * w[weight]
        show(dw, kw)
        show(db, O)
        show(dx, W)


main()
