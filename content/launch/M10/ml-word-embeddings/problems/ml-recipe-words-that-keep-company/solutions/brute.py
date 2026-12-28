import sys
from math import log


def company_table(C, alpha):
    W, K = len(C), len(C[0])
    everything = sum(sum(r) for r in C)
    smooth = 0.0
    for k in range(K):
        smooth += sum(C[i][k] for i in range(W)) ** alpha
    M = []
    for i in range(W):
        row = []
        for j in range(K):
            if C[i][j] == 0:
                row.append(0.0)
                continue
            seen = C[i][j] / everything
            word = sum(C[i]) / everything
            context = sum(C[k][j] for k in range(W)) ** alpha / smooth
            row.append(max(0.0, log(seen / (word * context)) / log(2)))
        M.append(row)
    return M


def main():
    lines = [x.split() for x in sys.stdin.read().split("\n")]
    at = 1
    for _ in range(int(lines[0][0])):
        W, K, alpha = int(lines[at][0]), int(lines[at][1]), float(lines[at][2])
        at += 1
        C = [[int(x) for x in r] for r in lines[at:at + W]]
        at += W
        for row in company_table(C, alpha):
            print(" ".join("%.6f" % x for x in row))


main()
