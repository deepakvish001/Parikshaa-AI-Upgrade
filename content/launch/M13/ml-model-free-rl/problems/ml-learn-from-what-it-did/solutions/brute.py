import sys


def play(S, A, start, n, alpha, gamma, eps, goes, points, draws):
    score = {(s, a): 0.0 for s in range(S) for a in range(A)}

    def choose(s, k):
        u, v = draws[k]
        if u < eps:
            return int(v * A)
        top = max(score[s, a] for a in range(A))
        for a in range(A):
            if score[s, a] >= top - 1e-9:
                return a

    k, games = 0, 0
    while k < n:
        s, a = start, choose(start, k)
        while k < n:
            z, target = goes[s][a], points[s][a]
            b = None
            if z != -1:
                b = choose(z, k + 1)
                target += gamma * score[z, b]
            score[s, a] = score[s, a] * (1 - alpha) + alpha * target
            k += 1
            if z == -1:
                games += 1
                break
            s, a = z, b
    return [[score[s, a] for a in range(A)] for s in range(S)], games


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, columns, kind):
        nonlocal at
        out = [[kind(x) for x in data[at + i * columns:at + (i + 1) * columns]] for i in range(rows)]
        at += rows * columns
        return out

    for _ in range(int(data[0])):
        S, A, start, n = table(1, 4, int)[0]
        alpha, gamma, eps = table(1, 3, float)[0]
        goes, points, draws = table(S, A, int), table(S, A, int), table(n + 1, 2, float)
        Q, games = play(S, A, start, n, alpha, gamma, eps, goes, points, draws)
        for row in Q:
            print(" ".join("%.6f" % x for x in row))
        print(games)


main()
