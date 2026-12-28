import sys
import numpy as np


def find_marks(n, src, dst, bonus, gamma):
    near = [[] for _ in range(n)]
    for u, v, f in zip(src.tolist(), dst.tolist(), bonus.tolist()):
        near[u].append((v, 1.0 / gamma, f / gamma))
        near[v].append((u, gamma, -f))
    a, b = np.ones(n), np.zeros(n)
    group = np.full(n, -1)
    for root in range(n):
        if group[root] >= 0:
            continue
        group[root] = root
        todo = [root]
        for u in todo:
            for v, k, c in near[u]:
                if group[v] < 0:
                    group[v] = root
                    a[v], b[v] = k * a[u], k * b[u] + c
                    todo.append(v)
    factor = gamma * a[dst] - a[src]
    rest = bonus - (gamma * b[dst] - b[src])
    marks = b.copy()
    for root in np.unique(group[src]):
        size = np.where(group[src] == root, np.abs(factor), 0.0)
        i = int(np.argmax(size))
        if size[i] > 1e-9:
            marks += np.where(group == root, a * rest[i] / factor[i], 0.0)
    wrong = np.abs(gamma * marks[dst] - marks[src] - bonus)
    if gamma == 1 and wrong.max() > 1e-6:
        return None
    return marks


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, gamma = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        table = np.array(data[at:at + 3 * m], dtype=np.float64).reshape(m, 3)
        at += 3 * m
        marks = find_marks(n, table[:, 0].astype(np.int64), table[:, 1].astype(np.int64), table[:, 2].copy(), gamma)
        if marks is None:
            print("NO")
        else:
            print("YES")
            print(" ".join("%.6f" % (round(float(x), 6) + 0.0) for x in marks))


main()
