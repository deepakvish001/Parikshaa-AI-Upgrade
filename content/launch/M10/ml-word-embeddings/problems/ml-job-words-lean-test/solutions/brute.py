import sys
import math


def cosine(p, q):
    pp = math.fsum(x * x for x in p)
    qq = math.fsum(x * x for x in q)
    if pp == 0 or qq == 0:
        return 0.0
    return math.fsum(x * y for x, y in zip(p, q)) / math.sqrt(pp) / math.sqrt(qq)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, a, b, d = [int(x) for x in data[at:at + 4]]
        at += 4
        rows = []
        for _ in range(2 * n + a + b):
            rows.append([float(x) for x in data[at:at + d]])
            at += d
        left, right = rows[2 * n:2 * n + a], rows[2 * n + a:]
        lean = []
        for w in rows[:2 * n]:
            lean.append(sum(cosine(w, x) for x in left) / a - sum(cosine(w, y) for y in right) / b)
        gap = sum(lean[:n]) - sum(lean[n:])
        middle = sum(lean) / (2 * n)
        spread = math.sqrt(sum((x - middle) ** 2 for x in lean) / (2 * n - 1))
        effect = 0.0 if spread < 1e-9 else gap / n / spread
        ways = hits = 0
        for mask in range(1 << (2 * n)):
            if bin(mask).count("1") != n:
                continue
            ways += 1
            other = 0.0
            for i in range(2 * n):
                other += lean[i] if mask >> i & 1 else -lean[i]
            if other > gap - 1e-9:
                hits += 1
        print("%.6f %.6f %.6f" % (gap, effect, hits / ways))


main()
