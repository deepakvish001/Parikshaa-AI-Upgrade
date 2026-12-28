import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, b, keep, r = [int(v) for v in data[at:at + 5]]
        at += 5
        W = []
        for _ in range(m):
            W.append([float(v) for v in data[at:at + n]])
            at += n
        X = []
        for _ in range(b):
            X.append([float(v) for v in data[at:at + n]])
            at += n
        stays = set()

        def pick(places):
            best = None
            for i, j in places:
                if (i, j) not in stays and (best is None or abs(W[i][j]) > abs(W[best[0]][best[1]])):
                    best = (i, j)
            stays.add(best)

        for i in range(m):
            for _ in range(r):
                pick([(i, j) for j in range(n)])
        while len(stays) < keep:
            pick([(i, j) for i in range(m) for j in range(n)])
        loss = 0.0
        for x in X:
            for i in range(m):
                gap = 0.0
                for j in range(n):
                    if (i, j) not in stays:
                        gap += W[i][j] * x[j]
                loss += gap * gap
        print("%d %.6f" % ((m * n - keep) * b, loss / (b * m)))
        for i in range(m):
            print(" ".join("%g" % (W[i][j] if (i, j) in stays else 0) for j in range(n)))


main()
