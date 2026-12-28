import sys
import math


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        N, C, H, W, r = (int(next(data)) for _ in range(5))
        maps = [[[[int(next(data)) for _ in range(W)] for _ in range(H)] for _ in range(C)] for _ in range(N)]
        W1 = [[float(next(data)) for _ in range(C)] for _ in range(r)]
        b1 = [float(next(data)) for _ in range(r)]
        W2 = [[float(next(data)) for _ in range(r)] for _ in range(C)]
        b2 = [float(next(data)) for _ in range(C)]
        for photo in maps:
            z = [sum(sum(row) for row in table) / (H * W) for table in photo]
            h = []
            for j in range(r):
                h.append(max(0.0, math.fsum([b1[j]] + [W1[j][c] * z[c] for c in range(C)])))
            knobs, total = [], 0.0
            for c in range(C):
                u = math.fsum([b2[c]] + [W2[c][j] * h[j] for j in range(r)])
                if u >= 0:
                    small = math.exp(-u)
                    knobs.append(1 / (1 + small))
                    total += math.log1p(small)
                else:
                    small = math.exp(u)
                    knobs.append(small / (1 + small))
                    total += -u + math.log1p(small)
            print("%.8f" % (total / C))
            for c in range(C):
                for row in photo[c]:
                    print(" ".join("%.8f" % (v * knobs[c]) for v in row))


main()
