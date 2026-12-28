import sys


def top(values):
    high = max(values)
    for i, v in enumerate(values):
        if v >= high - 1e-9:
            return i


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, A, n = int(data[at]), int(data[at + 1]), int(data[at + 2])
        alpha, gamma = float(data[at + 3]), float(data[at + 4])
        at += 5
        naina, aman, bela = {}, {}, {}
        for _ in range(n):
            s, a, r, z, c = (int(x) for x in data[at:at + 5])
            at += 5
            learner, adviser = (aman, bela) if c == 0 else (bela, aman)
            solo_target, twin_target = r, r
            if z != -1:
                solo_target += gamma * max(naina.get((z, b), 0.0) for b in range(A))
                pick = top([learner.get((z, b), 0.0) for b in range(A)])
                twin_target += gamma * adviser.get((z, pick), 0.0)
            old = naina.get((s, a), 0.0)
            naina[(s, a)] = old + alpha * (solo_target - old)
            old = learner.get((s, a), 0.0)
            learner[(s, a)] = old + alpha * (twin_target - old)
        for s in range(S):
            p = [aman.get((s, a), 0.0) for a in range(A)]
            q = [bela.get((s, a), 0.0) for a in range(A)]
            solo = max(naina.get((s, a), 0.0) for a in range(A))
            gap = solo - max((x + y) / 2 for x, y in zip(p, q))
            print(" ".join("%.6f" % x for x in p + q + [gap]))


main()
