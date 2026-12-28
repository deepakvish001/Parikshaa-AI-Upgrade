import sys


def solve(a, b):
    n = len(b)
    m = [list(row) + [v] for row, v in zip(a, b)]
    for i in range(n):
        p = max(range(i, n), key=lambda r: abs(m[r][i]))
        m[i], m[p] = m[p], m[i]
        for r in range(n):
            if r != i:
                f = m[r][i] / m[i][i]
                m[r] = [x - f * y for x, y in zip(m[r], m[i])]
    return [m[i][n] / m[i][i] for i in range(n)]


def fit(rows, goal):
    n, d = len(rows), len(rows[0])
    mean = [sum(r[j] for r in rows) / n for j in range(d)]
    size = [(sum((r[j] - mean[j]) ** 2 for r in rows) / n) ** 0.5 + 1e-9 for j in range(d)]
    flat = [[(x - a) / s for x, a, s in zip(r, mean, size)] for r in rows]
    mid = sum(goal) / n
    a = [[sum(r[i] * r[j] for r in flat) + (1.0 if i == j else 0.0) for j in range(d)] for i in range(d)]
    b = [sum(r[i] * (y - mid) for r, y in zip(flat, goal)) for i in range(d)]
    w = solve(a, b)
    return lambda r: mid + sum(v * (x - a) / s for v, x, a, s in zip(w, r, mean, size))


def growth(xs, ys, new_xs, new_ys):
    """Foretell ys from xs by a line: how many times larger is the squared miss on the new innings?"""
    n = len(xs)
    mx, my = sum(xs) / n, sum(ys) / n
    slope = sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / (sum((x - mx) ** 2 for x in xs) + 1e-9)
    before = sum((my + slope * (x - mx) - y) ** 2 for x, y in zip(xs, ys)) / n
    after = sum((my + slope * (x - mx) - y) ** 2 for x, y in zip(new_xs, new_ys)) / len(new_xs)
    return after / (before + 1e-9)


def middle(v):
    v = sorted(v)
    return (v[(len(v) - 1) // 2] + v[len(v) // 2]) / 2


def blend_runs(past, runs, new):
    old, fresh = list(zip(*past)), list(zip(*new))
    d = len(old)
    lost = [middle([growth(old[i], old[j], fresh[i], fresh[j]) for i in range(d) if i != j]) for j in range(d)]
    worst = max(range(d), key=lambda j: lost[j])
    use = [j for j in range(d) if j != worst or lost[j] < 2.2]
    say = fit([[r[i] for i in use] for r in past], runs)
    return [say([r[i] for i in use]) for r in new]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q, m = (int(x) for x in data[at + 2:at + 5])
        at += 5
        past, runs, new = [], [], []
        for _ in range(n):
            past.append([float(x) for x in data[at:at + m]])
            runs.append(float(data[at + m]))
            at += m + 1
        for _ in range(q):
            new.append([float(x) for x in data[at:at + m]])
            at += m
        print(*["%.3f" % x for x in blend_runs(past, runs, new)])


main()
