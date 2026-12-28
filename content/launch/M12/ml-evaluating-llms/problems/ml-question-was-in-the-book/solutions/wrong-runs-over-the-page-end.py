import sys
import numpy as np


def seen_before(text, page, asks, owner, right, n, line):
    m, w, q = len(text), len(asks), len(right)
    words = np.concatenate((text, asks))
    place = np.concatenate((page, owner + page[-1] + 1))
    size = int(words.max()) + 1
    code = words
    for step in range(1, n):
        if len(code) < 2:
            code = code[:0]
            break
        code = np.unique(code[:-1] * size + words[step:], return_inverse=True)[1].reshape(-1)
    start = np.arange(len(code))
    start = start[(start + n <= m) | ((start >= m) & (place[start] == place[start + n - 1]))]
    book, own = start[start < m], start[start >= m]
    known = own[np.isin(code[own], code[book])] - m
    turn = np.zeros(w + 1, dtype=np.int64)
    np.add.at(turn, known, 1)
    np.add.at(turn, known + n, -1)
    covered = np.bincount(owner, weights=np.cumsum(turn)[:w] > 0, minlength=q)
    length = np.bincount(owner, minlength=q)
    dirty = 100 * covered >= line * length
    parts = [right[g].mean() if g.any() else -1.0 for g in (~dirty, dirty)]
    return covered / length, parts[0], parts[1]


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        m, w, q, n, line = (int(x) for x in data[at:at + 5])
        at += 5
        rows = []
        for size in (m, m, w, w, q):
            rows.append(data[at:at + size].copy())
            at += size
        text, page, asks, owner, right = rows
        shares, clean, dirty = seen_before(text, page, asks, owner, right, n, line)
        print(" ".join("%.6f" % s for s in shares))
        print("%.6f %.6f" % (clean, dirty))


main()
