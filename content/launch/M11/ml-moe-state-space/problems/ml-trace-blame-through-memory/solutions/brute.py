import sys
import math


def series(z, first):
    # first = 1: the sum of z^k / (k + 1)!; first = 2: the sum of (k + 1) z^k / (k + 2)!
    total, term, k = 0.0, 1.0 / first, 0
    while k < 80:
        total += term * (k + 1 if first == 2 else 1)
        k += 1
        term *= z / (k + first)
    return total


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, N = int(data[at]), int(data[at + 1])
        at += 2
        lists = []
        for size in (T, T, T, N, N, N):
            lists.append([float(v) for v in data[at:at + size]])
            at += size
        x, g, s, a, b, c = lists
        states, errors = [], []
        h = [0.0] * N
        for t in range(T):
            h = [math.exp(a[j] * s[t]) * h[j] + b[j] * s[t] * series(a[j] * s[t], 1) * x[t] for j in range(N)]
            states.append(h)
            errors.append(sum(c[j] * h[j] for j in range(N)) - g[t])

        def change(j, what, where=-1):
            # run memory place j and carry the derivative of its state along
            total = moved = 0.0
            for t in range(T):
                z = a[j] * s[t]
                keep, before = math.exp(z), states[t - 1][j] if t else 0.0
                moved *= keep
                if what == "a":
                    moved += s[t] * keep * before + b[j] * s[t] * s[t] * series(z, 2) * x[t]
                elif what == "b":
                    moved += s[t] * series(z, 1) * x[t]
                elif t == where:
                    moved += keep * (a[j] * before + b[j] * x[t])
                total += errors[t] * c[j] * moved
            return total

        print("%.6f" % (sum(e * e for e in errors) / 2))
        print(" ".join("%.6f" % change(j, "a") for j in range(N)))
        print(" ".join("%.6f" % change(j, "b") for j in range(N)))
        print(" ".join("%.6f" % sum(errors[t] * states[t][j] for t in range(T)) for j in range(N)))
        print(" ".join("%.6f" % sum(change(j, "s", w) for j in range(N)) for w in range(T)))


main()
