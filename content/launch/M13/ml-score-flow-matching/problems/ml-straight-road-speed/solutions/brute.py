import sys
import math


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, m, d = [int(next(data)) for _ in range(3)]

        def row(k, kind=float):
            return [kind(next(data)) for _ in range(k)]

        A = [row(d) for _ in range(d)]
        b, c, q = row(d), row(d), row(m, int)
        P = [row(d) for _ in range(m)]
        pick, tau = row(n, int), row(n)
        loss, grad, speeds = 0.0, [[0.0] * d for _ in range(d)], []
        for i in range(n):
            x0, p, s = row(d), P[pick[i]], tau[i]
            x = [(1 - s) * x0[k] + s * p[k] for k in range(d)]
            for r in range(d):
                miss = sum(A[r][k] * x[k] for k in range(d)) + s * b[r] + c[r] - (p[r] - x0[r])
                loss += miss * miss / n
                for k in range(d):
                    grad[r][k] += 2 * miss * x[k] / n
            starts = [[(x[k] - s * pj[k]) / (1 - s) for k in range(d)] for pj in P]
            logs = [math.log(qj) - sum(v * v for v in st) / 2 for qj, st in zip(q, starts)]
            top = max(logs)
            part = [math.exp(v - top) for v in logs]
            speeds.append([sum(g * (pj[k] - st[k]) for g, pj, st in zip(part, P, starts)) / sum(part) for k in range(d)])
        print("%.6f" % loss)
        for line in grad + speeds:
            print(" ".join("%.6f" % v for v in line))


main()
