import sys


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, count):
        nonlocal at
        out = []
        for _ in range(rows):
            out.append([round(10 * float(v)) for v in data[at:at + count]])
            at += count
        return out

    for _ in range(int(data[0])):
        N, C, H, W, M, O, s = map(int, data[at:at + 7])
        at += 7
        photos = [[[[v // 10 for v in row] for row in table(H, W)] for _ in range(C)] for _ in range(N)]
        w1, w2, w3 = table(M, C), table(M, 9 * M), table(O, M)
        wp = table(O, C) if s != 1 or O != C else None
        print(N, O, (H - 1) // s + 1, (W - 1) // s + 1)
        for X in photos:
            few = [[[max(0, sum(w1[m][c] * X[c][r][q] for c in range(C))) for q in range(W)] for r in range(H)] for m in range(M)]
            answer = [[] for _ in range(O)]
            for r in range(0, H, s):
                rows = [[] for _ in range(O)]
                for q in range(0, W, s):
                    mid = []
                    for m in range(M):
                        total = 0
                        for k in range(M):
                            for a in range(3):
                                for b in range(3):
                                    y, x = r + a - 1, q + b - 1
                                    if 0 <= y < H and 0 <= x < W:
                                        total += w2[m][9 * k + 3 * a + b] * few[k][y][x]
                        mid.append(max(0, total))
                    for o in range(O):
                        main_road = sum(w3[o][m] * mid[m] for m in range(M))
                        if wp is None:
                            side = 1000 * X[o][r][q]
                        else:
                            side = 100 * sum(wp[o][c] * X[c][r][q] for c in range(C))
                        rows[o].append("%.4f" % (max(0, main_road + side) / 1000))
                for o in range(O):
                    answer[o].append(" ".join(rows[o]))
            for lines in answer:
                print("\n".join(lines))


main()
