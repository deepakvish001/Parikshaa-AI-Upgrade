import sys


def review_vectors(E, share, ids, mask, q, a):
    d = len(q)
    close, vectors = [], []
    for row, real in zip(ids, mask):
        total, v = 0.0, [0.0] * d
        for j, m in zip(row, real):
            if m == 0 or j < 0:
                continue
            g = a / (a + share[j])
            total += g
            for k in range(d):
                v[k] += g * E[j][k]
        if total > 0:
            v = [x / total for x in v]
        lv = sum(x * x for x in v) ** 0.5
        lq = sum(x * x for x in q) ** 0.5
        if lv < 1e-9 or lq < 1e-9:
            close.append(0.0)
        else:
            close.append(sum(x * y for x, y in zip(v, q)) / (lv * lq))
        vectors.append(v)
    return close, vectors


def main():
    lines = [x.split() for x in sys.stdin.read().split("\n")]
    at = 1
    for _ in range(int(lines[0][0])):
        V, d, n, L = [int(x) for x in lines[at][:4]]
        a = float(lines[at][4])
        at += 1
        E = [[float(x) for x in r] for r in lines[at:at + V]]
        at += V
        share = [float(x) for x in lines[at]]
        q = [float(x) for x in lines[at + 1]]
        at += 2
        ids = [[int(x) for x in r] for r in lines[at:at + n]]
        at += n
        mask = [[int(x) for x in r] for r in lines[at:at + n]]
        at += n
        close, vectors = review_vectors(E, share, ids, mask, q, a)
        for c, v in zip(close, vectors):
            print(" ".join("%.6f" % x for x in [c] + list(v)))


main()
