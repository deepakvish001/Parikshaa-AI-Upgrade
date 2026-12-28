import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        rows, marks, fresh = [], [], []
        for _ in range(n):
            rows.append([float(v) for v in data[at:at + d]])
            marks.append(int(data[at + d]))
            at += d + 1
        for _ in range(m):
            fresh.append([float(v) for v in data[at:at + d]])
            at += d
        for j in range(d):
            mean = sum(r[j] for r in rows) / n
            spread = math.sqrt(sum((r[j] - mean) ** 2 for r in rows) / n)
            if spread < 1e-9:
                spread = 1.0
            for r in rows + fresh:
                r[j] = (r[j] - mean) / spread
        w, b = [0.0] * d, 0.0
        for _ in range(150):
            gw, gb = [0.0] * d, 0.0
            for r, y in zip(rows, marks):
                z = b
                for j in range(d):
                    z += w[j] * r[j]
                g = 1 / (1 + math.exp(-max(-30, min(30, z)))) - y
                gb += g
                for j in range(d):
                    gw[j] += g * r[j]
            b -= 2 * gb / n
            w = [w[j] - 2 * gw[j] / n for j in range(d)]
        print(" ".join("1" if b + sum(w[j] * r[j] for j in range(d)) >= 0 else "0" for r in fresh))


main()
