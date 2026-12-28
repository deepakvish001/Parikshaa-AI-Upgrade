import sys


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        N, C, H, W, O, kh, kw, s, p = (int(next(data)) for _ in range(9))
        X = [[[[int(next(data)) for _ in range(W)] for _ in range(H)] for _ in range(C)] for _ in range(N)]
        S = [[[round(10 * float(next(data))) for _ in range(kw)] for _ in range(kh)] for _ in range(C)]
        M = [[round(10 * float(next(data))) for _ in range(C)] for _ in range(O)]
        bias = [round(10 * float(next(data))) for _ in range(O)]
        tops = list(range(-p, H + p - kh + 1, s))
        lefts = list(range(-p, W + p - kw + 1, s))
        thin = full = 0
        lines = []
        for n in range(N):
            table = [[[0] * len(lefts) for _ in tops] for _ in range(O)]
            for i, top in enumerate(tops):
                for j, left in enumerate(lefts):
                    seen = []
                    for c in range(C):
                        tenths = 0
                        for a in range(kh):
                            for b in range(kw):
                                thin += 1
                                y, x = top + a, left + b
                                if 0 <= y < H and 0 <= x < W:
                                    tenths += S[c][a][b] * X[n][c][y][x]
                        seen.append(min(60, max(0, tenths)))
                    for o in range(O):
                        hundredths = 10 * bias[o]
                        for c in range(C):
                            thin += 1
                            full += kh * kw
                            hundredths += M[o][c] * seen[c]
                        table[o][i][j] = hundredths
            for channel in table:
                for row in channel:
                    lines.append(" ".join("%.4f" % (v / 100) for v in row))
        print(N, O, len(tops), len(lefts), "%.8f" % (thin / full))
        print("\n".join(lines))


main()
