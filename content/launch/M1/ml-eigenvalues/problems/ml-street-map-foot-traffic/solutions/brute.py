import sys


def crowd_at_corners(n, streets, bus, stay, walkers):
    out = [0] * n
    for a, b, w in streets:
        out[a] += w
    share = [b / sum(bus) for b in bus]
    # row i: crowd i - (what comes on foot) - (what comes by bus from corners with no street) = bus riders with streets
    T = [[0.0] * (n + 1) for _ in range(n)]
    for i in range(n):
        T[i][i] = 1.0
        T[i][n] = (1 - stay) * walkers * share[i]
        for j in range(n):
            if out[j] == 0:
                T[i][j] -= stay * share[i]
    for a, b, w in streets:
        T[b][a] -= stay * w / out[a]
    for c in range(n):
        p = max(range(c, n), key=lambda r: abs(T[r][c]))
        T[c], T[p] = T[p], T[c]
        for r in range(n):
            if r != c and T[r][c] != 0:
                f = T[r][c] / T[c][c]
                T[r] = [x - f * y for x, y in zip(T[r], T[c])]
    return [T[i][n] / T[i][i] for i in range(n)]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, stay, walkers = int(data[at]), int(data[at + 1]), float(data[at + 2]), int(data[at + 3])
        at += 4
        bus = [float(v) for v in data[at:at + n]]
        at += n
        streets = []
        for _ in range(m):
            streets.append(tuple(int(v) for v in data[at:at + 3]))
            at += 3
        print(" ".join("%.9f" % (round(v, 9) + 0.0) for v in crowd_at_corners(n, streets, bus, stay, walkers)))


main()
