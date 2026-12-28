import sys
import numpy as np


def lowest_loss(boards, mover, visits, winner):
    M, n = boards.shape[:2]
    own = (boards * mover[:, None, None]).reshape(M, -1)
    z = np.tile(winner * mover, 8).astype(np.float64)
    share = visits / visits.sum(axis=1, keepdims=True)
    cells = np.arange(n * n).reshape(n, n)
    seen, targets = [], []
    for table in (cells, cells[:, ::-1]):
        for quarter in range(4):
            order = np.rot90(table, quarter).ravel()
            seen.append(own[:, order])
            targets.append(share[:, np.append(order, n * n)])
    seen, targets = np.concatenate(seen), np.concatenate(targets)
    _, group, size = np.unique(seen, axis=0, return_inverse=True, return_counts=True)
    group = group.ravel()
    table = group.reshape(8, M)
    first = np.argmin(table, axis=0)
    chosen = first * M + np.arange(M)
    targets = np.tile(targets[chosen], (8, 1))
    group = np.tile(group[chosen], 8)
    boards_found = len(size)
    group = np.unique(group, return_inverse=True)[1].ravel()
    size = np.bincount(group)
    v = np.bincount(group, weights=z) / size
    value_part = np.mean((z - v[group]) ** 2)
    policy_part = 0.0
    for a in range(n * n + 1):
        p = np.bincount(group, weights=targets[:, a]) / size
        used = p > 0
        policy_part -= np.sum(size[used] * p[used] * np.log(p[used]))
    return boards_found, value_part, policy_part / len(z)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        M, n = int(data[at]), int(data[at + 1])
        at += 2
        wide = 2 + n * n + n * n + 1
        block = data[at:at + M * wide].reshape(M, wide)
        at += M * wide
        boards = block[:, 2:2 + n * n].reshape(M, n, n)
        found, value_part, policy_part = lowest_loss(boards, block[:, 0], block[:, 2 + n * n:], block[:, 1])
        print("%d %.6f %.6f" % (found, value_part, policy_part))


main()
