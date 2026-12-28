import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        C, B, H, W, kh, kw, sh, sw, ph, pw, HB, WB = data[at:at + 12]
        at += 12
        x = data[at:at + C * H * W]
        at += C * H * W
        w = data[at:at + C * B * kh * kw]
        at += C * B * kh * kw
        # count the places of the stencil by walking
        rows = len([r for r in range(-ph, HB + ph, sh) if r + kh <= HB + ph])
        cols = len([q for q in range(-pw, WB + pw, sw) if q + kw <= WB + pw])
        if rows != H or cols != W:
            print("impossible")
            continue
        for b in range(B):
            for r in range(HB):
                shown = []
                for q in range(WB):
                    total = 0
                    for i in range(H):
                        e = r - (i * sh - ph)
                        if e < 0 or e >= kh:
                            continue
                        for j in range(W):
                            f = q - (j * sw - pw)
                            if 0 <= f < kw:
                                for c in range(C):
                                    total += x[(c * H + i) * W + j] * w[((c * B + b) * kh + e) * kw + f]
                    shown.append("%.2f" % total)
                print(" ".join(shown))


main()
