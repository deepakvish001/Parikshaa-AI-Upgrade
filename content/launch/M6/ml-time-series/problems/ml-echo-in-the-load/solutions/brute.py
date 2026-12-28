import sys


def solve(rows, right):
    n = len(right)
    m = [list(rows[i]) + [right[i]] for i in range(n)]
    for c in range(n):
        best = max(range(c, n), key=lambda i: abs(m[i][c]))
        m[c], m[best] = m[best], m[c]
        for i in range(n):
            if i != c:
                f = m[i][c] / m[c][c]
                for j in range(c, n + 1):
                    m[i][j] -= f * m[c][j]
    return [m[i][n] / m[i][i] for i in range(n)]


def echo_forecast(load, order, steps):
    if min(load) == max(load):
        return [0.0] * order, [0.0] * order, [load[0]] * steps
    n = len(load)
    mean = sum(load) / n
    bottom = sum((x - mean) ** 2 for x in load)
    r = []
    for k in range(order + 1):
        r.append(sum((load[t] - mean) * (load[t - k] - mean) for t in range(k, n)) / bottom)
    rows = [[r[abs(k - j)] for j in range(1, order + 1)] for k in range(1, order + 1)]
    a = solve(rows, r[1:])
    known = list(load)
    for _ in range(steps):
        t = len(known)
        known.append(mean + sum(a[j - 1] * (known[t - j] - mean) for j in range(1, order + 1)))
    return r[1:], a, known[n:]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, order, steps = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        load = [float(x) for x in data[at:at + n]]
        at += n
        for part in echo_forecast(load, order, steps):
            print(" ".join("%.6f" % v for v in part))


main()
