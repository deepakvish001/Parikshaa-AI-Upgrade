import sys


def curve(y, start, w):
    s = y[0] if start == 2 else 0.0
    count = 0
    out = []
    for v in y:
        if v == v:
            s = w * s + (1 - w) * v
            count += 1
        out.append(s / (1 - w ** count) if start == 1 else s)
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, r, q = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        y = [float(v) for v in data[at:at + n]]
        at += n
        steps = [int(v) for v in data[at:at + r]]
        at += r
        points = [float(v) for v in data[at:at + r]]
        at += r
        asked = [int(v) for v in data[at:at + q]]
        at += q
        best = []
        for start in range(3):
            low = (float("inf"), 0)
            for i in range(100, 1000):
                c = curve(y, start, i / 1000)
                low = min(low, (max(abs(c[k - 1] - p) for k, p in zip(steps, points)), i))
            best.append(low)
        start = min(range(3), key=lambda j: best[j][0])
        w = best[start][1] / 1000
        c = curve(y, start, w)
        print(" ".join("%.6f" % g for g, _ in best))
        print("%d %.3f" % (start, w))
        print(" ".join("%.6f" % c[k - 1] for k in asked))


main()
