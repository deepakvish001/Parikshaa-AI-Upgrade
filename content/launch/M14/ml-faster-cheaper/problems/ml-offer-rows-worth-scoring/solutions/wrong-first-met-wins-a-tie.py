import sys
import numpy as np


def best_offers(items, queries, k):
    n = len(items)
    size = (items * items).sum(axis=1)
    walk = np.argsort(-size, kind="stable")
    size = size[walk]
    rows = items[walk].astype(np.float64)
    tag = np.arange(n)[::-1]
    best = np.zeros((len(queries), k), dtype=np.int64)
    looked = np.zeros(len(queries), dtype=np.int64)
    for j, q in enumerate(queries):
        power = int(q @ q)
        point = q.astype(np.float64)
        m = min(n, max(4 * k, 64))
        while True:
            key = (rows[:m] @ point).astype(np.int64) * n + tag[:m]
            top = np.sort(np.partition(key, m - k)[m - k:])[::-1]
            worst = int(top[-1]) // n
            if m == n or (worst > 0 and power * int(size[m]) < worst * worst):
                break
            m = min(n, 2 * m)
        best[j] = walk[n - 1 - top % n]
        if worst <= 0:
            looked[j] = n
        else:
            need = -(-worst * worst // power)
            looked[j] = np.searchsorted(-size, -need, side="right")
    return best, looked


def main():
    data = np.array(sys.stdin.buffer.read().split(), dtype=np.int64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, d, m, k = (int(v) for v in data[at:at + 4])
        at += 4
        items = data[at:at + n * d].reshape(n, d)
        at += n * d
        queries = data[at:at + m * d].reshape(m, d)
        at += m * d
        best, looked = best_offers(items, queries, k)
        for ids, c in zip(best, looked):
            out.append(" ".join(str(int(v)) for v in ids) + " " + str(int(c)))
    print("\n".join(out))


main()
