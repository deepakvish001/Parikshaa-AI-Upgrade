import sys
import numpy as np


def unet_ledger(H, W, C, B, D, K, P, N):
    lost = 2 * (K - 1 - 2 * P)

    def fit(side):
        bottom = 1
        while True:
            end = bottom
            for _ in range(D):
                end = 2 * end - lost
                if end < 1:
                    break
            if end >= 1:
                break
            bottom += 1
        first = bottom + lost
        for _ in range(D):
            first = 2 * first + lost
        if side <= first:
            return first
        step = 2 ** D
        return first + (side - first + step - 1) // step * step

    def walk(side):
        skips, cuts = [], []
        for _ in range(D):
            side -= lost
            skips.append(side)
            side //= 2
        side -= lost
        for i in range(D - 1, -1, -1):
            side *= 2
            cuts.append((skips[i] - side) // 2)
            side -= lost
        return skips, cuts[::-1], side

    def conv(k, before, after):
        return (k * k * before + 1) * after

    used = (fit(H), fit(W))
    skip_h, cut_h, out_h = walk(used[0])
    skip_w, cut_w, out_w = walk(used[1])
    total, before = 0, C
    for i in range(D + 1):
        ch = B * 2 ** i
        total += conv(K, before, ch) + conv(K, ch, ch)
        before = ch
    for i in range(D):
        ch = B * 2 ** i
        total += conv(2, 2 * ch, ch) + conv(K, 2 * ch, ch) + conv(K, ch, ch)
    total += conv(1, B, N)
    rows = [(skip_h[i], skip_w[i], cut_h[i], cut_w[i], 2 * B * 2 ** i) for i in range(D)]
    return used, rows, (out_h, out_w), total


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    for q in range(data[0]):
        used, rows, out, total = unet_ledger(*data[1 + 8 * q:9 + 8 * q])
        print(int(used[0]), int(used[1]))
        for row in rows:
            print(" ".join(str(int(x)) for x in row))
        print(int(out[0]), int(out[1]), int(total))


main()
