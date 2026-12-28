import sys


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = []
        for _ in range(rows):
            out.append([float(v) for v in data[at:at + cols]])
            at += cols
        return out

    for _ in range(int(data[0])):
        n, d, m = (int(v) for v in data[at:at + 3])
        at += 3
        X, W, b, G = table(n, d), table(d, m), table(1, m)[0], table(n, m)
        Z = [[b[j] + sum(X[r][i] * W[i][j] for i in range(d)) for j in range(m)] for r in range(n)]
        asleep, gaps, untouched = [], [], 0
        for j in range(m):
            if all(Z[r][j] <= 0 for r in range(n)):
                asleep.append(j)
                gaps.append(min(abs(Z[r][j]) for r in range(n)))
            for i in range(d):
                heard = False
                for r in range(n):
                    slope = 1 if Z[r][j] > 0 else 0
                    if X[r][i] * slope * G[r][j] != 0:
                        heard = True
                        break
                if not heard:
                    untouched += 1
        print(len(asleep), untouched)
        print(" ".join(map(str, asleep)) or "none")
        print(" ".join("%.6f" % g for g in gaps) or "none")


main()
