import sys
import math


def main():
    data = iter(sys.stdin.read().split())

    def table(rows, cols):
        return [[float(next(data)) for _ in range(cols)] for _ in range(rows)]

    for _ in range(int(next(data))):
        n, m, k = [int(next(data)) for _ in range(3)]
        gamma = float(next(data))
        Z, E, G = table(n, k), table(m, k), table(n, k)
        chosen, total = [], 0.0
        for_stamps = [[0.0] * k for _ in range(m)]
        for_codes = []
        for z, g in zip(Z, G):
            best, where = None, None
            for j, e in enumerate(E):
                far = sum((a - b) ** 2 for a, b in zip(z, e))
                if best is None or far < best:
                    best, where = far, j
            chosen.append(where)
            total += best
            for r in range(k):
                for_stamps[where][r] += 2 * (E[where][r] - z[r]) / n
            for_codes.append([g[r] + gamma * 2 * (z[r] - E[where][r]) / n for r in range(k)])
        busy = 1.0
        for j in set(chosen):
            share = chosen.count(j) / n
            busy *= share ** -share
        print(" ".join(map(str, chosen)))
        print("%.8f %.8f %.8f" % (total / n, gamma * total / n, busy))
        for row in for_codes + for_stamps:
            print(" ".join("%.8f" % v for v in row))


main()
