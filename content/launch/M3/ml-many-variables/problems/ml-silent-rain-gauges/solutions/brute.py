import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        mean = [float(v) for v in data[at:at + d]]
        at += d
        cov = []
        for _ in range(d):
            cov.append([float(v) for v in data[at:at + d]])
            at += d
        for _ in range(n):
            row = data[at:at + d]
            at += d
            m = mean[:]
            C = [r[:] for r in cov]
            for k in range(d):
                if row[k] == "?":
                    continue
                pull = [C[i][k] / C[k][k] for i in range(d)]
                news = float(row[k]) - m[k]
                across = C[k][:]
                for i in range(d):
                    m[i] += pull[i] * news
                    for j in range(d):
                        C[i][j] -= pull[i] * across[j]
            filled = [m[i] if row[i] == "?" else float(row[i]) for i in range(d)]
            unsure = [C[i][i] if row[i] == "?" else 0.0 for i in range(d)]
            print(" ".join("%.6f" % v for v in filled + unsure))


main()
