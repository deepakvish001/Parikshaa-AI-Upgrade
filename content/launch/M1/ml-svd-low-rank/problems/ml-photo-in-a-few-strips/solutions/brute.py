import sys
import math


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


def layers(rows):
    # turn the columns until they are at right angles, and turn a unit table along
    n = len(rows[0])
    cols = [list(c) for c in zip(*rows)]
    turn = [[1.0 if i == j else 0.0 for i in range(n)] for j in range(n)]
    tiny = 1e-28 * sum(dot(c, c) for c in cols)
    for _ in range(80):
        moved = False
        for i in range(n):
            for j in range(i):
                a, b, g = dot(cols[i], cols[i]), dot(cols[j], cols[j]), dot(cols[i], cols[j])
                if min(a, b) <= tiny or abs(g) <= 1e-15 * math.sqrt(a * b):
                    continue
                moved = True
                z = (b - a) / (2 * g)
                tan = (1 if z >= 0 else -1) / (abs(z) + math.sqrt(1 + z * z))
                c = 1 / math.sqrt(1 + tan * tan)
                s = c * tan
                for T in (cols, turn):
                    p, q = T[i], T[j]
                    T[i] = [c * x - s * y for x, y in zip(p, q)]
                    T[j] = [s * x + c * y for x, y in zip(p, q)]
        if not moved:
            break
    return sorted(zip(cols, turn), key=lambda pair: -dot(pair[0], pair[0]))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, pix, num, q = [int(x) for x in data[at:at + 5]]
        at += 5
        photo = []
        for _ in range(m):
            photo.append([float(x) for x in data[at:at + n]])
            at += n
        parts = layers(photo)
        for B in data[at:at + q]:
            if pix * m * n <= int(B):
                print("-1 %d 0.000000" % (pix * m * n))
                continue
            k = sent = 0
            while k < min(m, n) and sent + num * (1 + m + n) <= int(B):
                k += 1
                sent += num * (1 + m + n)
            bad = 0.0
            for i in range(m):
                for j in range(n):
                    bad += (photo[i][j] - sum(u[i] * v[j] for u, v in parts[:k])) ** 2
            print("%d %d %.6f" % (k, sent, math.sqrt(bad / (m * n))))
        at += q


main()
