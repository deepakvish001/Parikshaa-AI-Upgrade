import sys


def inverse(a):
    d = len(a)
    m = [list(row) + [1.0 if i == j else 0.0 for j in range(d)] for i, row in enumerate(a)]
    for i in range(d):
        p = max(range(i, d), key=lambda r: abs(m[r][i]))
        m[i], m[p] = m[p], m[i]
        top = m[i][i]
        m[i] = [x / top for x in m[i]]
        for r in range(d):
            if r != i:
                f = m[r][i]
                m[r] = [x - f * y for x, y in zip(m[r], m[i])]
    return [row[d:] for row in m]


def nearest(x, mids, form):
    best = None
    for c, mid in enumerate(mids):
        z = [a - b for a, b in zip(x, mid)]
        far = sum(z[i] * sum(form[i][j] * z[j] for j in range(len(z))) for i in range(len(z)))
        if best is None or far < best[0]:
            best = (far, c)
    return best[1]


def sort_parcels(old, typed, new):
    n, d = len(old), len(old[0])
    mean = [sum(r[j] for r in old) / n for j in range(d)]
    size = [(sum((r[j] - mean[j]) ** 2 for r in old) / n) ** 0.5 + 1e-9 for j in range(d)]
    old = [[(x - m) / s for x, m, s in zip(r, mean, size)] for r in old]
    new = [[(x - m) / s for x, m, s in zip(r, mean, size)] for r in new]
    heap = list(typed)
    for _ in range(30):
        mids = []
        for c in range(3):
            mine = [r for r, h in zip(old, heap) if h == c] or old
            mids.append([sum(r[j] for r in mine) / len(mine) for j in range(d)])
        spread = [[1e-3 if i == j else 0.0 for j in range(d)] for i in range(d)]
        for r, h in zip(old, heap):
            z = [a - b for a, b in zip(r, mids[h])]
            for i in range(d):
                for j in range(d):
                    spread[i][j] += z[i] * z[j] / n
        form = inverse(spread)
        after = [nearest(r, mids, form) for r in old]
        if after == heap:
            break
        heap = after
    best = None
    for names in ((0, 1, 2), (0, 2, 1), (1, 0, 2), (1, 2, 0), (2, 0, 1), (2, 1, 0)):
        agree = sum(names[h] == y for h, y in zip(heap, typed))
        if best is None or agree > best[0]:
            best = (agree, names)
    return [best[1][nearest(r, mids, form)] for r in new]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q, d = (int(x) for x in data[at + 2:at + 5])
        at += 5
        old, typed, new = [], [], []
        for _ in range(n):
            old.append([float(x) for x in data[at:at + d]])
            typed.append(int(data[at + d]))
            at += d + 1
        for _ in range(q):
            new.append([float(x) for x in data[at:at + d]])
            at += d
        print(*sort_parcels(old, typed, new))


main()
