import sys


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        N, C, H, W, A, B, D, E = (int(next(data)) for _ in range(8))
        x = [[[[int(next(data)) for _ in range(W)] for _ in range(H)] for _ in range(C)] for _ in range(N)]
        kernels = []
        for outs, k in ((A, 1), (B, 3), (D, 5), (E, 1)):
            kernels.append([[[[int(next(data)) for _ in range(k)] for _ in range(k)] for _ in range(C)] for _ in range(outs)])
        dx = [[[[0] * W for _ in range(H)] for _ in range(C)] for _ in range(N)]
        for n in range(N):
            for branch, group in enumerate(kernels):
                for K in group:
                    r = len(K[0]) // 2
                    for i in range(H):
                        shown = []
                        for j in range(W):
                            used = []
                            for c in range(C):
                                if branch == 3:
                                    best = None
                                    for y in range(max(0, i - 1), min(H, i + 2)):
                                        for z in range(max(0, j - 1), min(W, j + 2)):
                                            if best is None or x[n][c][y][z] > x[n][c][best[0]][best[1]]:
                                                best = (y, z)
                                    used.append((c, best[0], best[1], K[c][0][0]))
                                    continue
                                for y in range(max(0, i - r), min(H, i + r + 1)):
                                    for z in range(max(0, j - r), min(W, j + r + 1)):
                                        used.append((c, y, z, K[c][y - i + r][z - j + r]))
                            total = sum(w * x[n][c][y][z] for c, y, z, w in used)
                            shown.append(max(0, total))
                            gradient = int(next(data))
                            if total > 0:
                                for c, y, z, w in used:
                                    dx[n][c][y][z] += w * gradient
                        print(*shown)
        for scan in dx:
            for channel in scan:
                for row in channel:
                    print(*row)


main()
