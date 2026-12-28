import sys


def replay(rows, k, w_stop, lr, b1, b2, eps, code):
    out = [[0.0] * len(w_stop) for _ in range(len(rows) - k)]
    for j in range(len(w_stop)):
        m = v = 0.0
        t = 0
        w = w_stop[j]
        for i in range(len(rows)):
            if i == k:
                if code in (1, 4):
                    m = 0.0
                if code in (2, 4):
                    v = 0.0
                if code in (3, 4):
                    t = 0
            t += 1
            m = b1 * m + (1 - b1) * rows[i][j]
            v = b2 * v + (1 - b2) * rows[i][j] ** 2
            if i >= k:
                w -= lr * (m / (1 - b1 ** t)) / ((v / (1 - b2 ** t)) ** 0.5 + eps)
                out[i - k][j] = w
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, s, d = int(data[at]), int(data[at + 1]), int(data[at + 2])
        lr, b1, b2, eps = [float(x) for x in data[at + 3:at + 7]]
        at += 7
        rows = []
        for _ in range(k + s + 1 + s):
            rows.append([float(x) for x in data[at:at + d]])
            at += d
        w_stop, log = rows[k + s], rows[k + s + 1:]
        best, size = None, []
        for code in range(5):
            out = replay(rows[:k + s], k, w_stop, lr, b1, b2, eps, code)
            size.append(sum((a - b) ** 2 for a, b in zip(out[0], w_stop)) ** 0.5)
            gap = max(abs(a - b) for x, y in zip(out, log) for a, b in zip(x, y))
            if best is None or gap < best[0]:
                best = (gap, code)
        print(best[1], "%.8f" % (size[best[1]] / size[0]))


main()
