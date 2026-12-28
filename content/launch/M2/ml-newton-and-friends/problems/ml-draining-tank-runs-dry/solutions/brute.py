import sys


def det(M):
    return (M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1])
            - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0])
            + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]))


def fit(ts, hs, r, k, c, steps):
    sums = []
    for step in range(steps + 1):
        S = 0.0
        M = [[0.0] * 3 for _ in range(3)]
        v = [0.0] * 3
        for t, h in zip(ts, hs):
            if r > k * t:
                root = r - k * t
                miss = h - c - root * root
                row = (2 * root, -2 * t * root, 1.0)
            else:
                miss = h - c
                row = (0.0, 0.0, 1.0)
            S += miss * miss
            for a in range(3):
                v[a] += row[a] * miss
                for b in range(3):
                    M[a][b] += row[a] * row[b]
        sums.append(S)
        if step == steps:
            break
        D = det(M)
        change = []
        for a in range(3):
            changed = [[v[i] if j == a else M[i][j] for j in range(3)] for i in range(3)]
            change.append(det(changed) / D)
        r, k, c = r + change[0], k + change[1], c + change[2]
    return r, k, c, sums


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, steps = int(data[at]), int(data[at + 1])
        r, k, c = map(float, data[at + 2:at + 5])
        at += 5
        ts = [float(v) for v in data[at:at + n]]
        hs = [float(v) for v in data[at + n:at + 2 * n]]
        at += 2 * n
        r, k, c, sums = fit(ts, hs, r, k, c, steps)
        print("%.9f %.9f %.9f %.9f" % (r, k, c, r / k))
        print(" ".join("%.9f" % v for v in sums))


main()
