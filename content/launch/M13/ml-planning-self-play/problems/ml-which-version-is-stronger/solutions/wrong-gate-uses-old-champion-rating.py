import sys
import numpy as np


def climb_ladder(sizes, games, K, gate):
    V = len(sizes) + 1
    R = np.zeros(V)
    R[0] = 1000.0
    ends = np.concatenate(([0], np.cumsum(sizes)))
    champion, champions = 0, []
    for v in range(1, V):
        R[v] = before = R[champion]
        rows = games[ends[v - 1]:ends[v]]
        if len(rows):
            a, b, s = rows[:, 0], rows[:, 1], rows[:, 2] / 2
            power = np.clip((R[b] - R[a]) / 400, -300, 300)
            change = K * (s - 1 / (1 + 10 ** power))
            R = R + np.bincount(a, change, V) - np.bincount(b, change, V)
        if R[v] - (R[champion] if len(rows) == 0 else before) >= gate - 1e-9:
            champion = v
        champions.append(champion)
    return R, champions


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, n, K, gate = (int(x) for x in data[at:at + 4])
        at += 4
        sizes = np.array(data[at:at + V - 1], dtype=np.int64)
        at += V - 1
        games = np.array(data[at:at + 3 * n], dtype=np.int64).reshape(n, 3)
        at += 3 * n
        ratings, champions = climb_ladder(sizes, games, K, gate)
        print(" ".join("%.6f" % x for x in ratings))
        print(" ".join(str(int(c)) for c in champions))


main()
