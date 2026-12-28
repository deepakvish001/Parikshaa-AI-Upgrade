import sys
import numpy as np


def run_pairs(K, y, C, alpha, b, pairs):
    tiny = 1e-9
    a = alpha.copy()
    moves = 0
    for i, j in pairs:
        held = a * y
        Ei = held @ K[i] + b - y[i]
        Ej = held @ K[j] + b - y[j]
        if y[i] == y[j]:
            low, high = max(0.0, a[i] + a[j] - C), min(C, a[i] + a[j])
        else:
            low, high = max(0.0, a[j] - a[i]), min(C, C + a[j] - a[i])
        slope = y[j] * (Ei - Ej)
        eta = K[i, i] + K[j, j] - 2 * K[i, j]
        if eta > tiny:
            new = min(high, max(low, a[j] + slope / eta))
        else:
            gain = [slope * (end - a[j]) - eta / 2 * (end - a[j]) ** 2 for end in (low, high)]
            pick = 1 if gain[1] > gain[0] + tiny else 0
            new = (low, high)[pick] if gain[pick] > tiny else a[j]
        dj = new - a[j]
        if abs(dj) < tiny:
            continue
        moves += 1
        di = -y[i] * y[j] * dj
        bi = b - Ei - y[i] * di * K[i, i] - y[j] * dj * K[i, j]
        bj = b - Ej - y[i] * di * K[i, j] - y[j] * dj * K[j, j]
        a[j] = new
        a[i] = min(C, max(0.0, a[i] + di))
        if tiny < a[i] < C - tiny:
            b = bi
        elif tiny < a[j] < C - tiny:
            b = bj
        else:
            b = (bi + bj) / 2
    return a, b, moves


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q = int(data[at]), int(data[at + 1])
        C, b = float(data[at + 2]), float(data[at + 3])
        at += 4
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        alpha = np.array(data[at:at + n], dtype=np.float64)
        at += n
        K = np.array(data[at:at + n * n], dtype=np.float64).reshape(n, n)
        at += n * n
        pairs = np.array(data[at:at + 2 * q], dtype=np.int64).reshape(q, 2)
        at += 2 * q
        a, b, moves = run_pairs(K, y, C, alpha, b, pairs)
        print("%d %.9f" % (moves, b + 0.0))
        print(" ".join("%.9f" % (v + 0.0) for v in a))


main()
