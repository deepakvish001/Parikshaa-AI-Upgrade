import sys
import numpy as np


def best_swap(stalls, depots):
    n, k = len(stalls), len(depots)
    x, y = stalls[:, 0], stalls[:, 1]
    dist = np.abs(x[:, None] - x) + np.abs(y[:, None] - y)
    to_depot = dist[:, depots]
    owner = to_depot.argmin(axis=1)
    first = to_depot.min(axis=1)
    now = int(first.sum())
    huge = np.int64(1) << 60
    if k > 1:
        second = np.partition(to_depot, 1, axis=1)[:, 1]
    else:
        second = np.full(n, huge)
    stay = np.minimum(dist, first[:, None])
    extra = np.minimum(dist, second[:, None]) - stay
    order = np.argsort(owner, kind="stable")
    used, start = np.unique(owner[order], return_index=True)
    after = np.tile(stay.sum(axis=0), (k, 1))
    after[used] += np.add.reduceat(extra[order], start, axis=0)
    after[:, depots] = huge
    alone = stay.sum(axis=0)
    alone[depots] = huge
    c = int(alone.argmin())
    p = int(after[:, c].argmin())
    if after[p, c] >= now:
        return -1, -1, now
    return p, c, int(after[p, c])


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        stalls = data[at:at + 2 * n].reshape(n, 2)
        at += 2 * n
        print(*[int(v) for v in best_swap(stalls, data[at:at + k])])
        at += k


main()
