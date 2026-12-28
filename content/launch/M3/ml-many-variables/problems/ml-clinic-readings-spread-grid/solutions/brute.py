import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, ddof = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        X = []
        for _ in range(n):
            X.append([float(v) for v in data[at:at + d]])
            at += d
        for a in range(d):
            row = []
            for b in range(d):
                total = 0.0
                for i in range(n):
                    for j in range(i):
                        total += (X[i][a] - X[j][a]) * (X[i][b] - X[j][b])
                row.append(total / (n * (n - ddof)) if n > ddof else 0.0)
            print(" ".join("%.6f" % v for v in row))


main()
