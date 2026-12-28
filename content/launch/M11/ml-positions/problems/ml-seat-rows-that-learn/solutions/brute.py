import sys


def main():
    data = sys.stdin.read().split()
    at = 1

    def rows(n, m, kind):
        nonlocal at
        got = []
        for _ in range(n):
            got.append([kind(x) for x in data[at:at + m]])
            at += m
        return got

    for _ in range(int(data[0])):
        B, T, d, L = [int(x) for x in data[at:at + 4]]
        at += 4
        real = rows(B, T, int)
        E = rows(B * T, d, float)
        P = rows(L, d, float)
        G = rows(B * T, d, float)
        D = [[0.0] * d for _ in range(L)]
        for b in range(B):
            seat = 0
            for i in range(T):
                if real[b][i] == 1:
                    for j in range(d):
                        E[b * T + i][j] += P[seat][j]
                        D[seat][j] += G[b * T + i][j]
                    seat += 1
        for row in E + D:
            print(" ".join("%.6f" % (x + 0.0) for x in row))


main()
