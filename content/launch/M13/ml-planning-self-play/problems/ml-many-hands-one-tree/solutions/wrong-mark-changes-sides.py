import sys
import numpy as np


def read_ahead(first, kids, prior, value, rounds, hands, lost, c):
    n = len(kids)
    N, W, marks = np.zeros(n), np.zeros(n), np.zeros(n)
    is_open = np.zeros(n, dtype=bool)
    is_open[0] = True
    vain = 0
    for _ in range(rounds):
        stopped, walks = set(), []
        for _ in range(hands):
            u, path = 0, []
            while is_open[u]:
                moves = slice(first[u], first[u] + kids[u])
                fake = lost * marks[moves]
                games = N[moves] + fake
                side = 1 if len(path) % 2 == 0 else -1
                mean = (W[moves] - side * fake) / np.maximum(games, 1)
                score = mean + c * prior[moves] * np.sqrt(1 + games.sum()) / (1 + games)
                u = int(first[u] + np.argmax(score >= score.max() - 1e-9))
                path.append(u)
            marks[path] += 1
            if u in stopped:
                vain += 1
            else:
                stopped.add(u)
                walks.append(path)
        marks[:] = 0
        for path in walks:
            result = value[path[-1]]
            for u in reversed(path):
                result = -result
                N[u] += 1
                W[u] += result
            is_open[path[-1]] = kids[path[-1]] > 0
    top = slice(first[0], first[0] + kids[0])
    return N[top].astype(np.int64), W[top] / np.maximum(N[top], 1), vain


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, rounds, hands, lost = [int(x) for x in data[at:at + 4]]
        c = float(data[at + 4])
        at += 5
        kids = np.array(data[at:at + n], dtype=np.int64)
        prior = np.array(data[at + n:at + 2 * n], dtype=np.float64)
        value = np.array(data[at + 2 * n:at + 3 * n], dtype=np.float64)
        at += 3 * n
        first = 1 + np.cumsum(kids) - kids
        visits, means, vain = read_ahead(first, kids, prior, value, rounds, hands, lost, c)
        print(" ".join(str(int(x)) for x in visits))
        print(" ".join("%.6f" % x for x in means))
        print(int(vain))


main()
