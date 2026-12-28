import sys


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        T, m = int(next(data)), int(next(data))
        w = [[float(next(data)) for _ in range(m)] for _ in range(T + 1)]
        g = [[float(next(data)) for _ in range(m)] for _ in range(T)]
        gg = go = oo = gd = od = 0.0
        for k in range(m):
            old = 0.0
            for s in range(T):
                now = w[s + 1][k] - w[s][k]
                gg += g[s][k] ** 2
                go += g[s][k] * old
                oo += old * old
                gd += g[s][k] * now
                od += old * now
                old = now
        # slopes of the misfit: gd - mu * go + lr * gg = 0 and od - mu * oo + lr * go = 0
        det = gg * oo - go * go
        mu = (gg * od - go * gd) / det
        lr = (go * od - oo * gd) / det
        print("%.8f %.8f" % (lr, mu))


main()
