import sys
import math


def own_bends(S):
    d = len(S)
    S = [row[:] for row in S]
    for _ in range(60):
        if sum(S[i][j] ** 2 for i in range(d) for j in range(d) if i != j) < 1e-26:
            break
        for p in range(d):
            for q in range(p + 1, d):
                if abs(S[p][q]) < 1e-300:
                    continue
                angle = 0.5 * math.atan2(2 * S[p][q], S[q][q] - S[p][p])
                c, s = math.cos(angle), math.sin(angle)
                for i in range(d):
                    a, b = S[i][p], S[i][q]
                    S[i][p], S[i][q] = c * a - s * b, s * a + c * b
                for i in range(d):
                    a, b = S[p][i], S[q][i]
                    S[p][i], S[q][i] = c * a - s * b, s * a + c * b
    return [S[i][i] for i in range(d)]


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        k, d = map(int, lines[at].split())
        at += 1
        for _ in range(k):
            g = [float(v) for v in lines[at].split()]
            H = [[float(v) for v in lines[at + 1 + i].split()] for i in range(d)]
            at += d + 1
            bends = own_bends([[(H[i][j] + H[j][i]) / 2 for j in range(d)] for i in range(d)])
            up = sum(1 for b in bends if b > 1e-6)
            down = sum(1 for b in bends if b < -1e-6)
            if any(abs(v) > 1e-6 for v in g):
                word = "moving"
            elif up == d:
                word = "valley"
            elif down == d:
                word = "peak"
            elif up and down:
                word = "pass"
            else:
                word = "flat"
            print("%s %.6f %.6f" % (word, min(bends), max(bends)))


main()
