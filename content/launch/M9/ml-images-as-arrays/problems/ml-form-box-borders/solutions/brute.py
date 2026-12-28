import sys
import math

GX = [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]]
GY = [[-1, -2, -1], [0, 0, 0], [1, 2, 1]]


def angle(gx, gy):
    if gx == 0 and gy == 0:
        return 0.0
    if gx == 0:
        return 90.0 if gy > 0 else 270.0
    base = math.degrees(math.atan(gy / gx))
    if gx < 0:
        return base + 180
    return base if gy >= 0 else base + 360


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, W = int(data[at]), int(data[at + 1])
        at += 2
        img = [[int(x) for x in data[at + i * W:at + (i + 1) * W]] for i in range(H)]
        at += H * W
        power, turn = [], []
        for i in range(H):
            p, d = [], []
            for j in range(W):
                gx = gy = 0
                for u in range(3):
                    for v in range(3):
                        a = min(max(i + u - 1, 0), H - 1)
                        b = min(max(j + v - 1, 0), W - 1)
                        gx += GX[u][v] * img[a][b]
                        gy += GY[u][v] * img[a][b]
                p.append("%.6f" % math.sqrt(gx * gx + gy * gy))
                d.append("%.6f" % angle(gx, gy))
            power.append(" ".join(p))
            turn.append(" ".join(d))
        print("\n".join(power + turn))


main()
