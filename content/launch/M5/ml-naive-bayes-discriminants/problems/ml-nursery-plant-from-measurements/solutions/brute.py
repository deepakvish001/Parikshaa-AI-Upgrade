import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, D, K, m = [int(x) for x in data[at:at + 4]]
        floor = float(data[at + 4])
        at += 5
        groups = [[] for _ in range(K)]
        for _ in range(n):
            groups[int(data[at])].append([float(x) for x in data[at + 1:at + 1 + D]])
            at += D + 1
        fits = []
        for rows in groups:
            fit = []
            for j in range(D):
                col = [r[j] for r in rows]
                mean = math.fsum(col) / len(col)
                var = math.fsum((x - mean) ** 2 for x in col) / len(col)
                fit.append((mean, var if var > floor else floor))
            fits.append(fit)
        for _ in range(m):
            plant = [float(x) for x in data[at:at + D]]
            at += D
            scores = []
            for c in range(K):
                s = math.log(len(groups[c])) - math.log(n)
                for x, (mean, var) in zip(plant, fits[c]):
                    s += -0.5 * math.log(2 * math.pi) - 0.5 * math.log(var) - (x - mean) ** 2 / (2 * var)
                scores.append(s)
            top = max(scores)
            for c in range(K):
                if scores[c] >= top - 1e-6:
                    print(c, "%.8f" % scores[c])
                    break


main()
