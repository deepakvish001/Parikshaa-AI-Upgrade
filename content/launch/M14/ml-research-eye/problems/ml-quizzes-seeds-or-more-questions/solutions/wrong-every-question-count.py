import sys


def parts(y):
    D, S, I = len(y), len(y[0]), len(y[0][0])
    ds = [[sum(y[d][s]) / I for s in range(S)] for d in range(D)]
    di = [[sum(y[d][s][i] for s in range(S)) / S for i in range(I)] for d in range(D)]
    dm = [sum(ds[d]) / S for d in range(D)]
    sm = [sum(ds[d][s] for d in range(D)) / D for s in range(S)]
    g = sum(dm) / D
    t1 = t2 = t3 = t4 = t5 = 0.0
    for d in range(D):
        for s in range(S):
            for i in range(I):
                t1 += (dm[d] - g) ** 2
                t2 += (sm[s] - g) ** 2
                t3 += (ds[d][s] - dm[d] - sm[s] + g) ** 2
                t4 += (di[d][i] - dm[d]) ** 2
                t5 += (y[d][s][i] - ds[d][s] - di[d][i] + dm[d]) ** 2
    v5 = t5 / (D * (S - 1) * (I - 1))
    v4 = (t4 / (D * (I - 1)) - v5) / S
    v3 = (t3 / ((D - 1) * (S - 1)) - v5) / I
    v2 = (t2 / (S - 1) - v5 - I * v3) / (D * I)
    v1 = (t1 / (D - 1) - v5 - S * v4 - I * v3) / (S * I)
    return [v1, v2, v3, v4, v5]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        D, S, I = [int(x) for x in data[at:at + 3]]
        quiz, seed, question, answer, budget = [int(x) for x in data[at + 3:at + 8]]
        at += 8
        y = []
        for d in range(D):
            y.append([])
            for s in range(S):
                y[d].append([float(x) for x in data[at:at + I]])
                at += I
        v = parts(y)
        a, b, c, q, e = [max(0.0, x) for x in v]
        best = None
        d = 1
        while d * (quiz + question + answer) + seed <= budget:
            s = 1
            while d * quiz + s * seed + d * question + d * s * answer <= budget:
                i = 1
                while d * quiz + s * seed + d * i * question + d * s * i * answer <= budget:
                    var = a / d + b / s + c / (d * s) + q / (d * i) + e / (d * s * i)
                    if best is None or var < best[0]:
                        best = (var, d, s, i)
                    i += 1
                s += 1
            d += 1
        print(" ".join("%.12f" % x for x in v))
        print("%.12f %d %d %d" % (best[0] ** 0.5, best[1], best[2], best[3]))


main()
