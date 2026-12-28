import sys
import numpy as np
from bisect import insort


def stations_by_tree(S, Q, k):
    d = S.shape[1]
    places = S.tolist()
    n = len(places)
    left, right, axis = [-1] * n, [-1] * n, [0] * n

    def make(ids, depth):
        if not ids:
            return -1
        a = depth % d
        ids = sorted(ids, key=lambda i: (places[i][a], i))
        half = len(ids) // 2
        node = ids[half]
        axis[node] = a
        left[node] = make(ids[:half], depth + 1)
        right[node] = make(ids[half + 1:], depth + 1)
        return node

    def walk(node, q, best):
        x = places[node]
        insort(best, (sum((u - v) * (u - v) for u, v in zip(x, q)), node), key=lambda pair: pair[0])
        del best[k:]
        seen = 1
        gap = q[axis[node]] - x[axis[node]]
        near, far = left[node], right[node]
        if gap >= 0:
            near, far = far, near
        if near >= 0:
            seen += walk(near, q, best)
        if far >= 0 and (len(best) < k or gap * gap <= best[-1][0]):
            seen += walk(far, q, best)
        return seen

    root = make(list(range(n)), 0)
    ids, visited = [], []
    for q in Q.tolist():
        best = []
        visited.append(walk(root, q, best))
        ids.append([i for _, i in best])
    return np.array(ids), np.array(visited)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, m, d, k = (int(x) for x in data[at:at + 4])
        at += 4
        S = data[at:at + n * d].reshape(n, d).copy()
        at += n * d
        Q = data[at:at + m * d].reshape(m, d).copy()
        at += m * d
        ids, visited = stations_by_tree(S, Q, k)
        for row, v in zip(ids, visited):
            print(*(int(i) for i in row), int(v))


main()
