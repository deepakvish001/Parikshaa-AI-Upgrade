import sys
import numpy as np


def lend_clock(script, heard, start, end, total):
    m, n = len(script), len(heard)
    number = {}
    s = np.array([number.setdefault(w, len(number)) for w in script], dtype=np.int64)
    h = np.array([number.setdefault(w, len(number)) for w in heard], dtype=np.int64)
    step = np.arange(n + 1)
    D = np.zeros((m + 1, n + 1), dtype=np.int64)
    D[0] = step
    differ = (s[:, None] != h[None, :]).astype(np.int64)
    for i in range(1, m + 1):
        row = D[i - 1] + 1
        row[1:] = np.minimum(row[1:], D[i - 1, :-1] + differ[i - 1])
        D[i] = np.minimum.accumulate(row - step) + step
    partner = np.full(m, -1)
    i, j = m, n
    while i > 0 or j > 0:
        if i > 0 and j > 0 and D[i, j] == D[i - 1, j - 1] + differ[i - 1, j - 1]:
            i, j = i - 1, j - 1
            partner[i] = j if differ[i, j] == 0 else -1
        elif i > 0 and D[i, j] == D[i - 1, j] + 1:
            i -= 1
        else:
            j -= 1
    begin, stop = np.zeros(m), np.zeros(m)
    w, low = 0, 0.0
    while w < m:
        b = w
        while b < m and partner[b] < 0:
            b += 1
        high = start[partner[b]] if b < m else total
        edges = low + (high - low) * np.arange(b - w + 1) / max(b - w, 1)
        begin[w:b], stop[w:b] = edges[:-1], edges[1:]
        if b < m:
            begin[b], stop[b] = start[partner[b]], end[partner[b]]
            low = stop[b]
        w = b + 1
    return D[m, n], begin, stop


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, total = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        script = data[at:at + m]
        at += m
        heard = data[at:at + 3 * n:3]
        start = np.array(data[at + 1:at + 3 * n:3], dtype=np.float64)
        end = np.array(data[at + 2:at + 3 * n:3], dtype=np.float64)
        at += 3 * n
        cost, begin, stop = lend_clock(script, heard, start, end, total)
        print(int(cost))
        for a, b in zip(begin, stop):
            print("%.6f %.6f" % (a, b))


main()
