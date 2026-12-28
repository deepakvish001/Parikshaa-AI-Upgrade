import sys
import numpy as np


def best_tree(score):
    s = score.tolist()
    n = len(s) - 1
    low = -10 ** 18
    # half spans: R/L finished (top word left/right), RL/LL just closed by a link
    R = [[0] * (n + 1) for _ in range(n + 1)]
    L = [[0] * (n + 1) for _ in range(n + 1)]
    RL = [[low] * (n + 1) for _ in range(n + 1)]
    LL = [[low] * (n + 1) for _ in range(n + 1)]
    cM = [[0] * (n + 1) for _ in range(n + 1)]
    cR = [[0] * (n + 1) for _ in range(n + 1)]
    cL = [[0] * (n + 1) for _ in range(n + 1)]
    for k in range(1, n):
        for i in range(1, n - k + 1):
            j = i + k
            best = low
            for c in range(i, j):
                v = R[i][c] + L[c + 1][j]
                if v > best:
                    best = v
                    cM[i][j] = c
            RL[i][j] = best + s[i][j]
            LL[i][j] = best + s[j][i]
            best = low
            for c in range(i + 1, j + 1):
                v = RL[i][c] + R[c][j]
                if v > best:
                    best = v
                    cR[i][j] = c
            R[i][j] = best
            best = low
            for c in range(i, j):
                v = L[i][c] + LL[c][j]
                if v > best:
                    best = v
                    cL[i][j] = c
            L[i][j] = best
    total, top = max((s[0][r] + L[1][r] + R[r][n], -r) for r in range(1, n + 1))
    top = -top
    heads = [0] * (n + 1)
    todo = [("L", 1, top), ("R", top, n)]
    while todo:
        kind, i, j = todo.pop()
        if i == j:
            continue
        if kind == "R":
            c = cR[i][j]
            todo += [("RL", i, c), ("R", c, j)]
        elif kind == "L":
            c = cL[i][j]
            todo += [("L", i, c), ("LL", c, j)]
        else:
            if kind == "RL":
                heads[j] = i
            else:
                heads[i] = j
            c = cM[i][j]
            todo += [("R", i, c), ("L", c + 1, j)]
    return total, heads[1:]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        score = np.array(data[at:at + (n + 1) ** 2], dtype=np.int64).reshape(n + 1, n + 1)
        at += (n + 1) ** 2
        total, heads = best_tree(score)
        print(int(total))
        print(" ".join(str(int(h)) for h in heads))


main()
