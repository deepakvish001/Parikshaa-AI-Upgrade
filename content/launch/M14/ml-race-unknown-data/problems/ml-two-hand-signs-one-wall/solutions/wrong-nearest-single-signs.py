import sys
import numpy as np


def read_two_signs(train, labels, photos, side, k):
    mean = np.array([train[labels == c].mean(axis=0) for c in range(k)])
    far = ((photos[:, None] - mean[None]) ** 2).sum(axis=2)
    return np.argsort(far, axis=1)[:, :2]
    y, x = np.mgrid[:side, :side] / (side - 1.0) - 0.5
    sheet, _ = np.linalg.qr(np.stack([np.ones(side * side), x.ravel(), y.ravel()], axis=1))

    def flat(rows):
        return rows - (rows @ sheet) @ sheet.T

    clean = flat(train)
    mean = np.array([clean[labels == c].mean(axis=0) for c in range(k)])
    wide = np.pad(mean.reshape(k, side, side), ((0, 0), (1, 1), (1, 1)), mode="edge")
    moved = [wide[:, a:a + side, b:b + side].reshape(k, -1) for a in range(3) for b in range(3)]
    moved = flat(np.concatenate(moved))
    moved /= np.linalg.norm(moved, axis=1, keepdims=True) + 1e-12
    name = np.tile(np.arange(k), 9)

    match = flat(photos) @ moved.T
    c = moved @ moved.T
    fair = name[:, None] < name[None, :]
    room = np.where(fair, 1.0 - c * c + 1e-9, 1.0)
    out = np.zeros((len(photos), 2), dtype=np.int64)
    for i, m in enumerate(match):
        u, v = m[:, None], m[None, :]
        gain = (u * u + v * v - 2 * c * u * v) / room
        gain[~fair | (u - c * v < 0) | (v - c * u < 0)] = -1.0
        a, b = np.unravel_index(np.argmax(gain), gain.shape)
        out[i] = name[a], name[b]
    return out


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        _, _, side, k, per, q = map(int, rows[at].split())
        at += 1
        named = np.array([row.split() for row in rows[at:at + k * per]], dtype=np.float64)
        at += k * per
        photos = np.array([row.split() for row in rows[at:at + q]], dtype=np.float64)
        at += q
        labels = named[:, 0].astype(np.int64)
        for a, b in read_two_signs(named[:, 1:], labels, photos, side, k):
            print(int(a), int(b))


main()
