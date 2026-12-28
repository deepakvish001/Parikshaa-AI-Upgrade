import sys
import math


def solve(a, b):
    n = len(a)
    a = [r[:] + [v] for r, v in zip(a, b)]
    logs = 0.0
    for i in range(n):
        logs += math.log(a[i][i])
        for r in range(i + 1, n):
            f = a[r][i] / a[i][i]
            for j in range(i, n + 1):
                a[r][j] -= f * a[i][j]
    x = [0.0] * n
    for i in range(n - 1, -1, -1):
        x[i] = (a[i][n] - sum(a[i][j] * x[j] for j in range(i + 1, n))) / a[i][i]
    return x, logs


def main():
    data = [float(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(int(data[0])):
        n, m, r = [int(x) for x in data[at:at + 3]]
        s, ell, v = data[at + 3:at + 6]
        at += 6
        t, y = data[at:at + n], data[at + n:at + 2 * n]
        at += 2 * n
        z, new = data[at:at + m], data[at + m:at + m + r]
        at += m + r

        def vec(a):
            return [s * math.exp(-(a - b) ** 2 / (2 * ell * ell)) for b in z]

        M = [vec(a) for a in z]
        far = [vec(a) for a in t]
        back = [solve(M, k)[0] for k in far]
        C = [[sum(p * q for p, q in zip(far[i], back[j])) + (v if i == j else 0) for j in range(n)] for i in range(n)]
        w, logs = solve(C, y)
        print("%.8f" % (-0.5 * sum(a * b for a, b in zip(w, y)) - 0.5 * logs - 0.5 * n * math.log(2 * math.pi)))
        for x in new:
            k = vec(x)
            share = [sum(p * q for p, q in zip(k, b)) for b in back]
            u, _ = solve(C, share)
            print("%.8f %.8f" % (sum(a * b for a, b in zip(u, y)), s - sum(a * b for a, b in zip(u, share))))


main()
