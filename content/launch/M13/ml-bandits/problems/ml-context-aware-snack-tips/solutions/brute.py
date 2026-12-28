import sys


def solve(m, right):
    d = len(m)
    rows = [m[i][:] + [right[i]] for i in range(d)]
    for i in range(d):
        p = max(range(i, d), key=lambda r: abs(rows[r][i]))
        rows[i], rows[p] = rows[p], rows[i]
        for r in range(i + 1, d):
            f = rows[r][i] / rows[i][i]
            for c in range(i, d + 1):
                rows[r][c] -= f * rows[i][c]
    out = [0.0] * d
    for i in range(d - 1, -1, -1):
        out[i] = (rows[i][d] - sum(rows[i][c] * out[c] for c in range(i + 1, d))) / rows[i][i]
    return out


def facts(slips, a, d, ridge):
    m = [[ridge if i == j else 0.0 for j in range(d)] for i in range(d)]
    q = [0.0] * d
    for x, pick, r in slips:
        if pick == a:
            for i in range(d):
                q[i] += r * x[i]
                for j in range(d):
                    m[i][j] += x[i] * x[j]
    return m, q


def tip_run(xs, ratings, alpha, ridge, lag):
    d, snacks = len(xs[0]), len(ratings[0])
    doors = []
    for t, x in enumerate(xs):
        slips = doors[:max(0, t - lag)]
        scores = []
        for a in range(snacks):
            m, q = facts(slips, a, d, ridge)
            theta = solve(m, q)
            side = solve(m, x)
            wide = sum(u * v for u, v in zip(x, side))
            scores.append(sum(u * v for u, v in zip(theta, x)) + alpha * max(0.0, wide) ** 0.5)
        pick = 0
        while scores[pick] < max(scores) - 1e-9:
            pick += 1
        doors.append((x, pick, ratings[t][pick]))
    return [p for _, p, _ in doors], [solve(*facts(doors, a, d, ridge)) for a in range(snacks)]


def main():
    read = iter(sys.stdin.read().split())
    for _ in range(int(next(read))):
        T, d, K, lag = [int(next(read)) for _ in range(4)]
        alpha, ridge = float(next(read)), float(next(read))
        xs, ratings = [], []
        for _ in range(T):
            xs.append([float(next(read)) for _ in range(d)])
            ratings.append([float(next(read)) for _ in range(K)])
        picks, theta = tip_run(xs, ratings, alpha, ridge, lag)
        print(" ".join(str(p + 1) for p in picks))
        for row in theta:
            print(" ".join("%.6f" % v for v in row))


main()
