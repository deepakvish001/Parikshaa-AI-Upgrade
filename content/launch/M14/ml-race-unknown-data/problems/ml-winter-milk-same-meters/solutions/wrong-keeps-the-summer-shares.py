import sys
import numpy as np


def read_new_season(rows, kind, later, k):
    mean, wide = rows.mean(axis=0), rows.std(axis=0)
    use = wide > 1e-9
    x = (rows[:, use] - mean[use]) / wide[use]
    q = (later[:, use] - mean[use]) / wide[use]
    d = x.shape[1]
    mids = np.array([x[kind == c + 1].mean(axis=0) for c in range(k)])
    off = x - mids[kind - 1]
    common = off.T @ off / len(x)
    logs = np.empty((len(q), k))
    for c in range(k):
        mine = off[kind == c + 1]
        # a kind with few old cans leans on the scatter of all kinds
        scatter = (mine.T @ mine + 5 * common) / (len(mine) + 5) + 1e-9 * np.eye(d)
        away = q - mids[c]
        far = np.einsum("ij,ij->i", away @ np.linalg.inv(scatter), away)
        logs[:, c] = -0.5 * (far + np.linalg.slogdet(scatter)[1])
    fits = np.exp(logs - logs.max(axis=1, keepdims=True))
    share = np.bincount(kind - 1, minlength=k) / len(kind)
    for _ in range(0):
        chance = fits * share
        chance /= chance.sum(axis=1, keepdims=True)
        before, share = share, chance.mean(axis=0)
        if np.abs(share - before).max() < 1e-7:
            break
    names = (fits * share).argmax(axis=1) + 1
    return np.bincount(names - 1, minlength=k) / len(names), names


def main():
    lines = sys.stdin.read().strip().split("\n")
    at = 1

    def table(count):
        nonlocal at
        block = np.array(" ".join(lines[at:at + count]).split(), dtype=np.float64).reshape(count, -1)
        at += count
        return block

    for _ in range(int(lines[0].split()[0])):
        _, _, k, d, n, m = map(int, lines[at].split())
        at += 1
        old = table(n)
        later = table(m)
        share, names = read_new_season(old[:, :d].copy(), old[:, d].astype(np.int64), later, k)
        print(" ".join("%.6f" % p for p in np.asarray(share).ravel()))
        print(*np.asarray(names).ravel().tolist())


main()
