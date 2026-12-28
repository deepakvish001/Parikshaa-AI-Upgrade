import sys
import numpy as np


def read_roll(chance, weight, m, r):
    n = len(chance)
    logs = np.full((n, 10), -np.inf)
    np.log(chance, out=logs, where=chance > 0)
    best = np.full((n + 1, m), -np.inf)
    best[n, 0] = 0.0
    whole = best[n].copy()
    for i in range(n - 1, -1, -1):
        fresh = np.full(m, -np.inf)
        for d in range(10):
            if chance[i, d] > 0:
                step = int(weight[i]) * d % m
                best[i] = np.maximum(best[i], logs[i, d] + np.roll(best[i + 1], step))
                fresh = np.logaddexp(fresh, logs[i, d] + np.roll(whole, step))
        whole = fresh
    if best[0, r] == -np.inf:
        return None
    digits, need = [], r
    for i in range(n):
        for d in range(10):
            left = (need - int(weight[i]) * d) % m
            if logs[i, d] + best[i + 1, left] > best[i, need] - 1e-9:
                digits.append(d)
                need = left
                break
    plain = np.zeros(m)
    plain[0] = 1.0
    for i in range(n):
        plain = sum(chance[i, d] * np.roll(plain, int(weight[i]) * d % m) for d in range(10))
    top = np.prod(chance[np.arange(n), digits])
    return digits, best[0, r], top / plain[r] if plain[r] > 0 else 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, r = [int(x) for x in data[at:at + 3]]
        at += 3
        weight = np.array(data[at:at + n], dtype=np.int64)
        at += n
        chance = np.array(data[at:at + 10 * n], dtype=np.float64).reshape(n, 10)
        at += 10 * n
        got = read_roll(chance, weight, m, r)
        if got is None:
            print("none")
        else:
            print("%s %.6f %.6f" % ("".join(str(int(d)) for d in got[0]), got[1], got[2]))


main()
