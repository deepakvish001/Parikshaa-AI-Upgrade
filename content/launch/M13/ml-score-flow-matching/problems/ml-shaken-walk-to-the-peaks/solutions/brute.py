import sys
import math


def chances(x, w, M, var, sg):
    logs = []
    for wk, mk, vk in zip(w, M, var):
        c = vk + sg * sg
        val = math.log(wk)
        for xi, mi in zip(x, mk):
            val -= 0.5 * math.log(2 * math.pi * c) + (xi - mi) ** 2 / (2 * c)
        logs.append(val)
    top = max(logs)
    part = [math.exp(v - top) for v in logs]
    return [p / sum(part) for p in part]


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, d, K, L, T = [int(next(data)) for _ in range(5)]
        eps = float(next(data))

        def row(k):
            return [float(next(data)) for _ in range(k)]

        w, var, sigmas = row(K), row(K), row(L)
        M = [row(d) for _ in range(K)]
        X = [row(d) for _ in range(n)]
        for sg in sigmas:
            a = eps * sg * sg / (sigmas[-1] * sigmas[-1])
            for _ in range(T):
                for i in range(n):
                    z = row(d)
                    r = chances(X[i], w, M, var, sg)
                    X[i] = [X[i][c] + a / 2 * sum(r[k] * (M[k][c] - X[i][c]) / (var[k] + sg * sg) for k in range(K))
                            + math.sqrt(a) * z[c] for c in range(d)]
        share = [0.0] * K
        for x in X:
            print(" ".join("%.6f" % v for v in x))
            for k, r in enumerate(chances(x, w, M, var, 0.0)):
                share[k] += r / n
        print(" ".join("%.6f" % v for v in share))


main()
