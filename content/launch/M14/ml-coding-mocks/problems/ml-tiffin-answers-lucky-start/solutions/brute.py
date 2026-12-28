import sys


def gap(a, b):
    return sum((p - q) ** 2 for p, q in zip(a, b))


def main():
    rows = [r.split() for r in sys.stdin.read().split("\n") if r.strip()]
    at = 1
    for _ in range(int(rows[0][0])):
        n, d, k, limit = (int(v) for v in rows[at])
        x = [[float(v) for v in r] for r in rows[at + 1:at + 1 + n]]
        w = [int(v) for v in rows[at + 1 + n]]
        u = [float(v) for v in rows[at + 2 + n]]
        at += 3 + n
        drawn = []
        for mark in u:
            chance = [w[i] * min(gap(x[i], x[j]) for j in drawn) if drawn else w[i] for i in range(n)]
            need, run, pick = mark * sum(chance), 0, 0
            for i in range(n):
                run += chance[i]
                if run > need:
                    pick = i
                    break
            drawn.append(pick)
        centres = [list(x[j]) for j in drawn]
        old, count = None, 0
        while count < limit:
            count += 1
            picks = []
            for row in x:
                far = [gap(row, c) for c in centres]
                picks.append(min(j for j in range(k) if far[j] <= min(far) + 1e-6))
            if picks == old:
                break
            old = picks
            for j in range(k):
                mass = sum(w[i] for i in range(n) if picks[i] == j)
                if mass > 0:
                    centres[j] = [sum(w[i] * x[i][a] for i in range(n) if picks[i] == j) / mass for a in range(d)]
        spread = sum(w[i] * gap(x[i], centres[picks[i]]) for i in range(n)) / sum(w)
        print(*drawn)
        print(*picks)
        for c in centres:
            print(" ".join("%.6f" % v for v in c))
        print("%d %.6f" % (count, spread))


main()
