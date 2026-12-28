import sys
import math


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, d, C, steps = (int(next(data)) for _ in range(4))
        lr = float(next(data))
        photos = []
        for _ in range(n):
            x = [float(next(data)) for _ in range(d)]
            photos.append((x, int(next(data))))
        W = [[float(next(data)) for _ in range(C)] for _ in range(d)]
        losses = []
        for _ in range(steps):
            loss = 0.0
            move = [[0.0] * C for _ in range(d)]
            for x, kind in photos:
                z = [sum(x[j] * W[j][k] for j in range(d)) for k in range(C)]
                top = max(z)
                weight = [math.exp(v - top) for v in z]
                total = sum(weight)
                loss += top - z[kind] + math.log(total)
                for k in range(C):
                    gap = weight[k] / total - (k == kind)
                    for j in range(d):
                        move[j][k] += gap * x[j]
            losses.append(loss / n)
            for j in range(d):
                for k in range(C):
                    W[j][k] -= lr * move[j][k] / n
        print(" ".join("%.6f" % v for v in losses))
        for row in W:
            print(" ".join("%.6f" % v for v in row))


main()
