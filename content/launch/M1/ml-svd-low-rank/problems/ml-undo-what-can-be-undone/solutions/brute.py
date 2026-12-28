import sys


def directions(S):
    # quarter by quarter turns of a symmetric table: its numbers and its directions (columns of V)
    n = len(S)
    S = [r[:] for r in S]
    V = [[float(i == j) for j in range(n)] for i in range(n)]
    for _ in range(60):
        off = sum(S[i][j] ** 2 for i in range(n) for j in range(n) if i != j)
        if off <= 1e-30 * sum(S[i][i] ** 2 for i in range(n)):
            break
        for p in range(n):
            for q in range(p + 1, n):
                if S[p][q] == 0:
                    continue
                h = (S[q][q] - S[p][p]) / (2 * S[p][q])
                t = (1 if h >= 0 else -1) / (abs(h) + (h * h + 1) ** 0.5)
                c = 1 / (t * t + 1) ** 0.5
                s = t * c
                for k in range(n):
                    a, b = S[k][p], S[k][q]
                    S[k][p], S[k][q] = c * a - s * b, s * a + c * b
                for k in range(n):
                    a, b = S[p][k], S[q][k]
                    S[p][k], S[q][k] = c * a - s * b, s * a + c * b
                for k in range(n):
                    a, b = V[k][p], V[k][q]
                    V[k][p], V[k][q] = c * a - s * b, s * a + c * b
    return [S[i][i] for i in range(n)], V


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, songs = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        A = []
        for _ in range(m):
            A.append([float(v) for v in data[at:at + n]])
            at += n
        cuts = [float(v) for v in data[at:at + songs]]
        at += songs
        B = []
        for _ in range(m):
            B.append([float(v) for v in data[at:at + songs]])
            at += songs
        square = [[sum(A[i][p] * A[i][q] for i in range(m)) for q in range(n)] for p in range(n)]
        power, V = directions(square)
        top = max(max(power), 0.0) ** 0.5
        X = [[0.0] * songs for _ in range(n)]
        kept = [0] * songs
        for j in range(songs):
            pull = [sum(A[i][p] * B[i][j] for i in range(m)) for p in range(n)]
            for l in range(n):
                if top > 0 and max(power[l], 0.0) ** 0.5 > cuts[j] * top:
                    kept[j] += 1
                    share = sum(V[p][l] * pull[p] for p in range(n)) / power[l]
                    for p in range(n):
                        X[p][j] += share * V[p][l]
        for r in X:
            print(" ".join("%.6f" % v for v in r))
        print(" ".join(map(str, kept)))


main()
