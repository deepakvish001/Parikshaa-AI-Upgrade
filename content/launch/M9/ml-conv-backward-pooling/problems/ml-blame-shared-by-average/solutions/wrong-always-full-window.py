import sys
import numpy as np


def share_blame(x, g, k, s, p):
    (kh, kw), (sh, sw), (ph, pw) = k, s, p
    C, H, W = x.shape
    ho, wo = (H + 2 * ph - kh) // sh + 1, (W + 2 * pw - kw) // sw + 1
    wide = np.pad(x, ((0, 0), (ph, ph), (pw, pw)))
    real = np.pad(np.ones((H, W)), ((ph, ph), (pw, pw)))
    places = [(slice(a, a + sh * (ho - 1) + 1, sh), slice(b, b + sw * (wo - 1) + 1, sw)) for a in range(kh) for b in range(kw)]
    total = np.zeros((C, ho, wo))
    count = np.zeros((ho, wo))
    for rows, cols in places:
        total += wide[:, rows, cols]
        count += real[rows, cols]
    count = np.full((ho, wo), float(kh * kw))
    share = g / count
    back = np.zeros(wide.shape)
    for rows, cols in places:
        back[:, rows, cols] += share
    return total / count, back[:, ph:ph + H, pw:pw + W]


def show(a):
    for row in a.reshape(-1, a.shape[-1]):
        print(" ".join("%.6f" % v for v in row))


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        C, H, W, kh, kw, sh, sw, ph, pw = (int(v) for v in data[at:at + 9])
        at += 9
        ho, wo = (H + 2 * ph - kh) // sh + 1, (W + 2 * pw - kw) // sw + 1
        x = data[at:at + C * H * W].reshape(C, H, W).copy()
        at += C * H * W
        g = data[at:at + C * ho * wo].reshape(C, ho, wo).copy()
        at += C * ho * wo
        out, dx = share_blame(x, g, (kh, kw), (sh, sw), (ph, pw))
        show(out)
        show(dx)


main()
