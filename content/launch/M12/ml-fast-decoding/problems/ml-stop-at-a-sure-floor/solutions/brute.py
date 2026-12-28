import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        L, n, d, V = [int(x) for x in data[at:at + 4]]
        line = float(data[at + 4])
        at += 5
        H = [[[0.0] * d for _ in range(n)] for _ in range(L)]
        for l in range(L):
            for i in range(n):
                for a in range(d):
                    H[l][i][a] = float(data[at])
                    at += 1
        W = []
        for _ in range(d):
            W.append([float(x) for x in data[at:at + V]])
            at += V

        def look(l, i):
            z = [sum(H[l][i][a] * W[a][j] for a in range(d)) for j in range(V)]
            top = max(z)
            return z.index(top), 1.0 / sum(math.exp(v - top) for v in z)

        layers = agree = 0
        for i in range(n):
            for l in range(L):
                word, chance = look(l, i)
                if chance >= line or l == L - 1:
                    break
            layers += l + 1
            agree += word == look(L - 1, i)[0]
        print("%.6f %.6f" % (layers / n, agree / n))


main()
