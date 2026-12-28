import sys
import numpy as np


def group_answers(x, w, u, limit):
    n, k = len(x), len(u)
    drawn = np.zeros(k, dtype=np.int64)
    near = np.ones(n)
    for j, mark in enumerate(u):
        chance = w * np.sqrt(near)
        run = np.cumsum(chance)
        drawn[j] = np.argmax(run > mark * run[-1])
        gap = ((x - x[drawn[j]]) ** 2).sum(axis=1)
        near = gap if j == 0 else np.minimum(near, gap)
    centres = x[drawn].astype(np.float64)
    picks = None
    rounds = 0
    while rounds < limit:
        rounds += 1
        far = ((x[:, None, :] - centres[None, :, :]) ** 2).sum(axis=2)
        new = np.argmax(far <= far.min(axis=1, keepdims=True) + 1e-6, axis=1)
        if picks is not None and np.array_equal(new, picks):
            break
        picks = new
        member = (picks[:, None] == np.arange(k)) * w[:, None]
        mass = member.sum(axis=0)
        total = member.T @ x
        moves = mass > 0
        centres[moves] = total[moves] / mass[moves][:, None]
    spread = (w * ((x - centres[picks]) ** 2).sum(axis=1)).sum() / w.sum()
    return drawn, picks, centres, rounds, spread


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, k, limit = (int(v) for v in data[at:at + 4])
        at += 4
        x = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        w = np.array(data[at:at + n], dtype=np.int64)
        at += n
        u = np.array(data[at:at + k], dtype=np.float64)
        at += k
        drawn, picks, centres, rounds, spread = group_answers(x, w, u, limit)
        print(*np.asarray(drawn).tolist())
        print(*np.asarray(picks).tolist())
        for row in np.asarray(centres).tolist():
            print(" ".join("%.6f" % v for v in row))
        print("%d %.6f" % (rounds, spread))


main()
