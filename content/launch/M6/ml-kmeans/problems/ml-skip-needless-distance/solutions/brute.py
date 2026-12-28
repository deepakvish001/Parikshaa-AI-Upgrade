import sys
import math


def fewer_looks(rows, depots, rounds):
    depots = [c[:] for c in depots]
    n, k = len(rows), len(depots)
    looks = [0]

    def look(i, j):
        looks[0] += 1
        return math.dist(rows[i], depots[j])

    def settle(i, known):
        found = sorted((known[j] if j in known else look(i, j), j) for j in range(k))
        return found[0][1], found[0][0], found[1][0]

    state = [settle(i, {}) for i in range(n)]
    for _ in range(rounds):
        moved = []
        for j in range(k):
            mine = [rows[i] for i in range(n) if state[i][0] == j]
            old = depots[j]
            if mine:
                depots[j] = [sum(column) / len(mine) for column in zip(*mine)]
            moved.append(math.dist(old, depots[j]))
        half = [min(math.dist(depots[j], depots[q]) for q in range(k) if q != j) / 2 for j in range(k)]
        for i in range(n):
            home, up, low = state[i]
            up += moved[home]
            low -= max(moved)
            bar = max(low, half[home])
            if up > bar:
                up = look(i, home)
                if up > bar:
                    home, up, low = settle(i, {home: up})
            state[i] = (home, up, low)
    return depots, looks[0]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, d, rounds = (int(v) for v in data[at:at + 4])
        at += 4
        rows = [[float(v) for v in data[at + i * d:at + i * d + d]] for i in range(n + k)]
        at += (n + k) * d
        depots, looks = fewer_looks(rows[:n], rows[n:], rounds)
        print(looks)
        for c in depots:
            print(" ".join("%.6f" % (v + 0.0) for v in c))


main()
