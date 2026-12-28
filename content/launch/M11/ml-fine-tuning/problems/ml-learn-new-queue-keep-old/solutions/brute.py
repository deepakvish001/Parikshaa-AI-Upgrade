import sys


def solve(a, b):
    size = len(b)
    rows = [a[i][:] + [b[i]] for i in range(size)]
    for c in range(size):
        best = max(range(c, size), key=lambda r: abs(rows[r][c]))
        rows[c], rows[best] = rows[best], rows[c]
        for r in range(size):
            if r != c:
                times = rows[r][c] / rows[c][c]
                for k in range(c, size + 1):
                    rows[r][k] -= times * rows[c][k]
    return [rows[i][size] / rows[i][i] for i in range(size)]


def loss(w, rows, ys):
    total = 0.0
    for x, y in zip(rows, ys):
        total += (sum(a * b for a, b in zip(x, w)) - y) ** 2
    return total / (2 * len(rows))


def learn_and_keep(w0, x_old, y_old, x_new, y_new, strengths, room):
    d = len(w0)
    use = [sum(x[j] ** 2 for x in x_old) / len(x_old) for j in range(d)]
    news, olds, found = [], [], []
    limit = loss(w0, x_old, y_old) + room
    for place, lam in enumerate(strengths, 1):
        a = [[sum(x[i] * x[j] for x in x_new) / len(x_new) for j in range(d)] for i in range(d)]
        b = [sum(x[i] * y for x, y in zip(x_new, y_new)) / len(x_new) for i in range(d)]
        for i in range(d):
            a[i][i] += lam * use[i]
            b[i] += lam * use[i] * w0[i]
        w = solve(a, b)
        news.append(loss(w, x_new, y_new))
        olds.append(loss(w, x_old, y_old))
        if olds[-1] <= limit:
            found.append((lam, place, w))
    if not found:
        return news, olds, 0, w0
    lam, place, w = min(found)
    return news, olds, place, w


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(k):
        nonlocal at
        at += k
        return [float(v) for v in data[at - k:at]]

    for _ in range(int(data[0])):
        d, m, n, s, room = take(5)
        d, m, n, s = int(d), int(m), int(n), int(s)
        w0 = take(d)
        old = [take(d + 1) for _ in range(m)]
        new = [take(d + 1) for _ in range(n)]
        strengths = take(s)
        a, b, pick, w = learn_and_keep(w0, [r[:d] for r in old], [r[d] for r in old], [r[:d] for r in new], [r[d] for r in new], strengths, room)
        print(" ".join("%.9f" % v for v in a))
        print(" ".join("%.9f" % v for v in b))
        print(pick, " ".join("%.9f" % v for v in w))


main()
