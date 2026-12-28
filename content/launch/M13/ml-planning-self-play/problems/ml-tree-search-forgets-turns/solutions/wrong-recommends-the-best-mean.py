import sys
import math
import numpy as np


def think(parent, who, result, plays, c):
    n = len(parent)
    below = [[] for _ in range(n)]
    for i in range(1, n):
        below[parent[i]].append(i)
    side = [1 - 2 * int(p) for p in who]
    N, W = [0] * n, [0] * n
    for _ in range(plays):
        path = [0]
        while below[path[-1]]:
            i = path[-1]
            if N[below[i][-1]] == 0:
                path.append(next(j for j in below[i] if N[j] == 0))
                break
            sign, log = side[i], math.log(N[i])
            values = [sign * W[j] / N[j] + c * math.sqrt(log / N[j]) for j in below[i]]
            top = max(values) - 1e-9
            path.append(next(j for j, v in zip(below[i], values) if v >= top))
        end = int(result[path[-1]])
        for i in path:
            N[i] += 1
            W[i] += end
    visits = [N[j] for j in below[0]]
    means = [side[0] * W[j] / max(1, N[j]) for j in below[0]]
    return visits, below[0][means.index(max(means))], side[0] * W[0] / plays


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, plays, c = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        parent, who, result = np.array(data[at:at + 3 * n], dtype=np.int64).reshape(3, n)
        at += 3 * n
        visits, move, mean = think(parent, who, result, plays, c)
        print(" ".join(str(int(v)) for v in visits))
        print("%d %.6f" % (move, mean))


main()
