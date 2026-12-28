import sys
import numpy as np


def parts(y):
    D, S, I = y.shape
    y = y - y.mean()
    ds, di = y.mean(axis=2), y.mean(axis=1)
    dm, sm = ds.mean(axis=1), ds.mean(axis=0)
    m1 = S * I * (dm ** 2).sum() / (D - 1)
    m2 = D * I * (sm ** 2).sum() / (S - 1)
    m3 = I * ((ds - dm[:, None] - sm) ** 2).sum() / ((D - 1) * (S - 1))
    m4 = S * ((di - dm[:, None]) ** 2).sum() / (D * (I - 1))
    m5 = ((y - ds[:, :, None] - di[:, None, :] + dm[:, None, None]) ** 2).sum() / (D * (S - 1) * (I - 1))
    return np.array([(m1 - m3 - m4 + m5) / (S * I), (m2 - m5) / (D * I), (m3 - m5) / I, (m4 - m5) / S, m5])


def best_split(y, quiz, seed, question, answer, budget):
    a, b, c, q, e = np.maximum(parts(y), 0.0)
    best = (np.inf, 1, 1, 1)
    d = 1
    while d * (quiz + question + answer) + seed <= budget:
        s = np.arange(1, (budget - d * quiz) // seed + 1)
        i = (budget - d * quiz - s * seed) // (d * (question + s * answer))
        s, i = s[i >= 1], i[i >= 1]
        var = a / d + b / s + (c + e / i) / (d * s) + q / (d * i)
        k = int(np.argmin(var))
        if var[k] < best[0]:
            best = (var[k], d, int(s[k]), int(i[k]))
        d += 1
    return best[0] ** 0.5, best[1], best[2], best[3]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        D, S, I = [int(x) for x in data[at:at + 3]]
        prices = [int(x) for x in data[at + 3:at + 8]]
        at += 8
        y = np.array(data[at:at + D * S * I], dtype=np.float64).reshape(D, S, I)
        at += D * S * I
        print(" ".join("%.12f" % x for x in parts(y.copy())))
        print("%.12f %d %d %d" % best_split(y, *prices))


main()
