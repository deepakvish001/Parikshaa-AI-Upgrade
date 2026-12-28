import sys
import numpy as np


def strip_report(photo, pix, num, budgets):
    m, n = photo.shape
    s = np.linalg.svd(photo, compute_uv=False)
    left = np.append(np.cumsum(s[::-1] ** 2)[::-1], 0.0)
    strip = num * (1 + m + n)
    fit = budgets // strip
    k = np.minimum(fit, min(m, n))
    sent = fit * strip
    error = np.sqrt(left[k] / (m * n))
    plain = budgets >= pix * m * n
    return np.where(plain, -1, k), np.where(plain, pix * m * n, sent), np.where(plain, 0.0, error)


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        m, n, pix, num, q = [int(x) for x in data[at:at + 5]]
        at += 5
        photo = np.array(data[at:at + m * n], dtype=np.float64).reshape(m, n)
        at += m * n
        budgets = np.array(data[at:at + q], dtype=np.int64)
        at += q
        for k, sent, error in zip(*strip_report(photo, pix, num, budgets)):
            out.append("%d %d %.6f" % (k, sent, error))
    print("\n".join(out))


main()
