import sys
import math


def rates(t, b0, b1):
    log_alpha = -(b1 - b0) / 4 * t * t - b0 / 2 * t
    sigma = math.sqrt(-math.expm1(2 * log_alpha))
    return math.exp(log_alpha), sigma, log_alpha - math.log(sigma)


def guess(x, alpha, sigma, centres, weights, s):
    v = alpha * alpha * s * s + sigma * sigma
    logs = []
    for mu, w in zip(centres, weights):
        far = 0.0
        for a, m in zip(x, mu):
            far += (a - alpha * m) ** 2
        logs.append(math.log(w) - far / (2 * v))
    top = max(logs)
    share = [math.exp(q - top) for q in logs]
    total = sum(share)
    noise = [0.0] * len(x)
    for p, mu in zip(share, centres):
        for j in range(len(x)):
            noise[j] += p / total * (x[j] - alpha * mu[j]) * sigma / v
    return [(a - sigma * z) / alpha for a, z in zip(x, noise)]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        B, K, d, M = (int(x) for x in data[at:at + 4])
        b0, b1, t_end, rho, s = (float(x) for x in data[at + 4:at + 9])
        at += 9
        weights, centres, points = [], [], []
        for _ in range(K):
            weights.append(float(data[at]))
            centres.append([float(x) for x in data[at + 1:at + 1 + d]])
            at += d + 1
        for _ in range(B):
            points.append([float(x) for x in data[at:at + d]])
            at += d
        first, last = rates(1.0, b0, b1)[2], rates(t_end, b0, b1)[2]
        clock = []
        for i in range(M + 1):
            want = first + (last - first) * (i / M) ** rho
            lo, hi = 0.0, 1.0
            for _ in range(60):
                mid = (lo + hi) / 2
                if rates(mid, b0, b1)[2] > want:
                    lo = mid
                else:
                    hi = mid
            clock.append((lo + hi) / 2)
        table = [rates(t, b0, b1) for t in clock]
        squares = [0.0] * (M + 1)
        ends = []
        for x in points:
            older = None
            for i in range(1, M + 2):
                a, sg, lam = table[i - 1]
                g = guess(x, a, sg, centres, weights, s)
                if i == M + 1:
                    x = g
                else:
                    a2, sg2, lam2 = table[i]
                    h = lam2 - lam
                    D = g
                    if i > 1:
                        r = (lam - table[i - 2][2]) / h
                        D = [(1 + 1 / (2 * r)) * u - 1 / (2 * r) * o for u, o in zip(g, older)]
                    x = [sg2 / sg * u - a2 * (math.exp(-h) - 1) * q for u, q in zip(x, D)]
                older = g
                for u in x:
                    squares[i - 1] += u * u
            ends.append(x)
        print(" ".join("%.8f" % t for t in clock))
        print(" ".join("%.8f" % (q / (B * d)) for q in squares))
        print(" ".join("%.8f" % u for u in ends[0]))
        print(" ".join("%.8f" % u for u in ends[-1]))


main()
