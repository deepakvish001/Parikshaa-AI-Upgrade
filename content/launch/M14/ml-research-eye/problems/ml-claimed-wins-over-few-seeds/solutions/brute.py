import sys


def summary(x, table):
    n = len(x)
    if n == 0:
        return 0.0, -1.0, -1.0
    mean = sum(x) / n
    if n == 1:
        return mean, -1.0, -1.0
    sd = (sum((v - mean) ** 2 for v in x) / (n - 1)) ** 0.5
    best = max(d for d in table if d <= n - 1)
    return mean, sd, table[best] * sd / n ** 0.5


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, s, r, c = (int(v) for v in data[at:at + 4])
        at += 4
        table = {int(d): float(v) for d, v in zip(data[at:at + r], data[at + r:at + 2 * r])}
        at += 2 * r
        rows = []
        for _ in range(m):
            rows.append([None if v == "x" else int(v) for v in data[at:at + s]])
            at += s
        for row in rows:
            print("%.6f %.6f %.6f" % summary([v for v in row if v is not None], table))
        for _ in range(c):
            a, b = rows[int(data[at])], rows[int(data[at + 1])]
            at += 2
            gaps = [p - q for p, q in zip(a, b) if p is not None and q is not None]
            mean, sd, half = summary(gaps, table)
            verdict = 0
            if half >= 0 and mean - half > 0:
                verdict = 1
            if half >= 0 and mean + half < 0:
                verdict = -1
            print("%d %.6f %.6f %d" % (len(gaps), mean, half, verdict))


main()
