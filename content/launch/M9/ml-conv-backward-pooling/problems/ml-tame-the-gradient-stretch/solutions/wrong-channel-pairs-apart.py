import sys
import numpy as np


def waves(w, n, m):
    # one O by C matrix for every wave (half of them: the rest are mirror images)
    return np.fft.rfft2(w, s=(n, m), axes=(2, 3)).transpose(2, 3, 0, 1)


def stretch(w, n, m):
    return np.linalg.svd(waves(w, n, m), compute_uv=False).max()


def calm_layer(w, n, m, bound):
    kh, kw = w.shape[2:]
    p, s, q = np.linalg.svd(waves(w, n, m), full_matrices=False)
    before = s.max()
    calm = waves(w, n, m)
    calm = calm * np.minimum(1.0, bound / np.maximum(np.abs(calm), 1e-300))
    z = np.fft.irfft2(calm.transpose(2, 3, 0, 1), s=(n, m), axes=(2, 3))
    cut = z[:, :, :kh, :kw]
    return before, cut, stretch(cut, n, m)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        O, C, kh, kw, n, m = (int(v) for v in data[at:at + 6])
        bound = float(data[at + 6])
        at += 7
        w = data[at:at + O * C * kh * kw].reshape(O, C, kh, kw).copy()
        at += O * C * kh * kw
        before, cut, after = calm_layer(w, n, m, bound)
        print("%.8f" % before)
        for row in np.asarray(cut).reshape(-1, kw):
            print(" ".join("%.8f" % v for v in row))
        print("%.8f" % after)


main()
